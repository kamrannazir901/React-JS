import { AnimatePresence, motion } from "motion/react";
import { cardColorMap, useCardContext } from "../context/CardMenuContext";
import { CKEditor } from "@ckeditor/ckeditor5-react";

import {
  ClassicEditor,
  Essentials,
  Paragraph,
  Bold,
  Italic,
  List,
  Heading,
} from "ckeditor5";

import React, { useEffect, useRef, useState } from "react";
import {
  MdPalette,
  MdNotifications,
  MdImage,
  MdArchive,
  MdMoreVert,
  MdDownload,
  MdAlarm,
} from "react-icons/md";
import CardMenu from "./CardMenu";
import { RiPushpin2Fill, RiPushpin2Line } from "react-icons/ri";
import Tooltip from "./Tooltip";

const Card = ({
  id,
  title,
  isPinned,
  content,
  labels,
  reminder,
  bgColor,
  dragArea,
}) => {
  const {
    menuData,
    handleMenu,
    pinCard,
    deleteLabel,
    deleteReminder,
    editTitle,
    editDesc,
  } = useCardContext();
  const cardRef = useRef(null);
  const [isEditorFocused, setIsEditorFocused] = useState(false);
  const editorRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (editorRef.current && !editorRef.current.contains(event.target)) {
        setIsEditorFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [backColor, setBackColor] = useState(cardColorMap[bgColor]);
  const editorInstanceRef = useRef(null);

  useEffect(() => {
    if (!editorInstanceRef.current) return;

    const view = editorInstanceRef.current.editing.view;
    const color = cardColorMap[bgColor];

    view.change((writer) => {
      writer.setStyle("background-color", color, view.document.getRoot());
      writer.setStyle("color", "#ffffff", view.document.getRoot()); // optional
    });
  }, [bgColor]);

  return (
    <div
      ref={cardRef}
      className="group rounded-[10px] tracking-tight relative w-72 text-white bg-zinc-900"
    >
      {/* main card */}
      <div className="flex flex-col">
        {/* title */}
        <div className="rounded-t-[10px] overflow-hidden">
          <CKEditor
            editor={ClassicEditor}
            data={title}
            config={{
              licenseKey: import.meta.env.VITE_EDITOR_KEY,
              plugins: [Essentials, Paragraph],
              toolbar: [],
            }}
            onReady={(editor) => {
              editorInstanceRef.current = editor;

              const view = editor.editing.view;
              view.change((writer) => {
                writer.setStyle(
                  "background-color",
                  backColor,
                  view.document.getRoot()
                );
                writer.setStyle("color", "#ffffff", view.document.getRoot());
                writer.setStyle(
                  "border-color",
                  "#000",
                  view.document.getRoot()
                );
              });
            }}
            onChange={(event, editor) => {
              const data = editor.getData();
              editTitle(id, data || "");
            }}
          />
        </div>
        {/* content */}

        <div
          ref={editorRef}
          className={`ckeditor-wrapper ${
            isEditorFocused ? "show-toolbar" : "hide-toolbar"
          }`}
        >
          <CKEditor
            editor={ClassicEditor}
            data={content}
            config={{
              licenseKey: import.meta.env.VITE_EDITOR_KEY,
              plugins: [Essentials, Paragraph, Bold, Italic, List, Heading],
              toolbar: ["bold", "italic", "numberedList", "bulletedList"],
            }}
            onReady={(editor) => {
              const view = editor.editing.view;

              const viewDocument = editor.editing.view.document;

              viewDocument.on("focus", () => {
                setIsEditorFocused(true);
              });

              view.change((writer) => {
                writer.setStyle(
                  "background-color",
                  "transparent",
                  view.document.getRoot()
                );
                writer.setStyle("color", "#ffffff", view.document.getRoot());
                writer.setStyle(
                  "border-color",
                  "#000",
                  view.document.getRoot()
                );
              });
            }}
            onChange={(event, editor) => {
              const data = editor.getData();
              editDesc(id, data || "");
            }}
          />
        </div>
        {/* labels and timer */}
        <div className="p-2 break-all">
          {(labels?.length > 0 || reminder?.message?.trim?.() !== "") && (
            <div className="flex select-none text-sm gap-2 flex-wrap items-center justify-start">
              {/* timer */}
              {typeof reminder?.message === "string" &&
                reminder?.message?.trim() !== "" && (
                  <div
                    className={`${bgColor} flex items-center gap-1 relative group/2 border border-[#666] rounded-full px-3`}
                  >
                    <div className="flex shrink-0 items-center gap-1 relative group-hover/2:right-2">
                      <MdAlarm className="shrink-0" />
                      <span className="line-clamp-1 relative shrink-0">
                        {reminder?.message}
                      </span>
                    </div>

                    <div className="absolute group-hover/2:right-2 right-0 hidden group-hover/2:block group/1">
                      <span
                        onClick={() => deleteReminder(id)}
                        className=" text-[#ddd] hover:text-white text-[.8rem] cursor-pointer"
                      >
                        X
                      </span>

                      <div
                        className={`absolute pointer-events-none opacity-0 group-hover/1:opacity-100 z-50 px-2 py-1 text-white bg-black rounded shadow
          whitespace-nowrap transition-all top-full mt-1 right-0 translate-x-1/2}`}
                      >
                        Delete reminder
                      </div>
                    </div>
                  </div>
                )}
              {/* labels */}
              {labels?.map((label, index) => (
                <div
                  key={index}
                  className={`${bgColor} relative group/2 flex items-center border border-[#666] rounded-full px-3`}
                >
                  <span className="line-clamp-1 capitalize relative group-hover/2:right-2">
                    {label}
                  </span>

                  <div className="absolute right-1 hidden group-hover/2:block group/1">
                    <span
                      onClick={() => deleteLabel(id, index)}
                      className="px-1 text-[#ddd] hover:text-white text-[.8rem] cursor-pointer"
                    >
                      X
                    </span>

                    <div
                      className={`absolute pointer-events-none opacity-0 group-hover/1:opacity-100 z-50 px-2 py-1 text-white bg-black rounded shadow
          whitespace-nowrap transition-all top-full mt-1 right-0 translate-x-1/2}`}
                    >
                      Remove label
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* footer */}
        <div
          className={`relative card-footer rounded-b-[10px] opacity-0 group-hover:opacity-100 transition-all flex items-center w-full justify-around ${bgColor} py-2 mt-2 px-4`}
          style={{
            opacity: menuData.cardId === id && menuData.type !== "" ? "1" : "",
          }}
        >
          <Tooltip text="Background options">
            <MdPalette onClick={(e) => handleMenu(e, "colors", id, cardRef)} />
          </Tooltip>
          <Tooltip text="Remind me">
            <MdNotifications
              onClick={(e) => handleMenu(e, "timer", id, cardRef)}
            />
          </Tooltip>
          <Tooltip text="Add image">
            <MdImage />
          </Tooltip>
          <Tooltip text="Archive">
            <MdArchive />
          </Tooltip>
          <Tooltip text="More">
            <MdMoreVert onClick={(e) => handleMenu(e, "more", id, cardRef)} />
          </Tooltip>

          {menuData.cardId === id && menuData.type !== "" && <CardMenu />}
        </div>

        {/* pin icon */}
        {isPinned ? (
          <div className="absolute right-4 top-4">
            <Tooltip text="Unpin note">
              <RiPushpin2Fill
                onClick={() => pinCard(id)}
                className=" opacity-0 transition-all group-hover:opacity-100 icon bg-zinc-800"
              />
            </Tooltip>
          </div>
        ) : (
          <div className="absolute right-4 top-4">
            <Tooltip text="Pin note">
              <RiPushpin2Line
                onClick={() => pinCard(id)}
                className="opacity-0 transition-all group-hover:opacity-100 icon bg-zinc-800"
              />
            </Tooltip>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
