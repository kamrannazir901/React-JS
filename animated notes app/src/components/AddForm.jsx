import React, { useEffect, useRef, useState } from "react";
import { useCardContext } from "../context/CardMenuContext";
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

const AddForm = () => {
  const {
    cardColors,
    tags,
    setTags,
    formData,
    setFormData,
    addNewNote,
    setShowForm,
  } = useCardContext();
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

  const [show, setShow] = useState(false);
  const labelField = useRef();

  useEffect(() => {
    if (show) {
      labelField.current.focus();
    }
  }, [show]);
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
      }}
      style={{ boxShadow: "inset 0 0 4px white" }}
      className="bg-black/40 backdrop-blur-2xl z-20 rounded-xl text-white p-8 max-w-[700px] w-full"
    >
      <div className="flex flex-col gap-8">
        <div className="flex items-baseline text-3xl font-bold">
          <p>Create new note</p>
          📝
        </div>
        <div>
          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (formData.title.trim() === "" || formData.desc.trim() === "")
                return;

              addNewNote();
            }}
            action=""
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Title"
              className="border p-2 rounded"
            />

            <div
              ref={editorRef}
              className={`form ckeditor-wrapper ${
                isEditorFocused ? "show-toolbar" : "hide-toolbar"
              }`}
            >
              <CKEditor
                editor={ClassicEditor}
                data={formData.desc}
                config={{
                  placeholder: "Write your note here...",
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
                    writer.setStyle(
                      "color",
                      "#ffffff",
                      view.document.getRoot()
                    );
                    writer.setStyle(
                      "border-color",
                      "#fff",
                      view.document.getRoot()
                    );
                  });
                }}
                onChange={(event, editor) => {
                  const data = editor.getData();
                  setFormData((prev) => ({ ...prev, desc: data }));
                }}
              />
            </div>

            {/* tags */}
            <div className="flex flex-col gap-3">
              <p className="font-semibold">
                Select or add labels{" "}
                <span className="text-sm text-[#999] font-normal">
                  (optional)
                </span>
              </p>
              <div className="flex items-center flex-wrap gap-2 text-sm">
                {tags.map((t, i) => {
                  return (
                    <div
                      onClick={() => {
                        setFormData((prev) => {
                          if (prev.selectedTags.includes(t)) {
                            const updatedTags = prev.selectedTags.filter(
                              (tag) => tag !== t
                            );

                            return { ...prev, selectedTags: updatedTags };
                          } else {
                            return {
                              ...prev,
                              selectedTags: [...prev.selectedTags, t],
                            };
                          }
                        });
                      }}
                      key={i}
                      className={`border px-2 hover:scale-95 cursor-pointer rounded-full ${
                        formData.selectedTags.includes(t)
                          ? "bg-white text-black"
                          : ""
                      }`}
                    >
                      {t}
                    </div>
                  );
                })}
                <div className="flex items-center gap-2">
                  {show && (
                    <div>
                      <input
                        ref={labelField}
                        type="text"
                        value={formData.newLabel}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            newLabel: e.target.value,
                          }));
                        }}
                        className="border-b w-full "
                        placeholder="Enter new label "
                      />
                    </div>
                  )}
                  <div
                    onClick={() => {
                      if (show) {
                        if (formData.newLabel.trim() === "") {
                          setShow(false);
                          return;
                        }

                        setFormData((prev) => ({
                          ...prev,
                          selectedTags: [prev.newLabel, ...prev.selectedTags],
                          newLabel: "",
                        }));

                        setTags((prev) => [formData.newLabel, ...prev]);

                        setShow(false);
                      } else {
                        setShow(true);
                      }
                    }}
                    className="border bg-white font-semibold text-black border-white px-2 cursor-pointer rounded-full"
                  >
                    {show ? "Add label" : "Add new"}
                  </div>
                </div>
              </div>
            </div>

            {/* colors */}
            <div className="flex flex-col gap-3">
              <p className="font-semibold">
                {" "}
                Select color{" "}
                <span className="text-sm text-[#999] font-normal">
                  (optional)
                </span>
              </p>

              <div className="flex items-center flex-wrap gap-2 text-sm">
                {cardColors.map((t, i) => {
                  return (
                    <div
                      key={i}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          color: t,
                        }))
                      }
                      className={`${t} border-2 border-transparent hover:border-white ${
                        formData.color === t && "border-white"
                      } w-12 h-12 cursor-pointer rounded-full`}
                    ></div>
                  );
                })}
              </div>
            </div>

            {/* reminder */}
            <div className="flex flex-col gap-3">
              <p className="font-semibold">
                {" "}
                Set reminder{" "}
                <span className="text-sm text-[#999] font-normal">
                  (optional)
                </span>
              </p>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="lg:flex-1 shrink-0">
                  <input
                    type="date"
                    value={formData.timer.date}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        timer: { ...prev.timer, date: e.target.value },
                      }))
                    }
                    min={new Date().toISOString().split("T")[0]}
                    className="p-2 w-full border rounded"
                  />
                </div>
                <div className="lg:flex-1 shrink-0">
                  <input
                    value={formData.timer.time}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        timer: { ...prev.timer, time: e.target.value },
                      }))
                    }
                    type="time"
                    className="p-2 w-full border rounded"
                  />
                </div>
                <div className="lg:flex-1 shrink-0">
                  <select
                    value={formData.timer.repeat}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        timer: { ...prev.timer, repeat: e.target.value },
                      }))
                    }
                    className="border w-full cursor-pointer p-2 rounded"
                  >
                    <option value="" className="bg-black">
                      Don't repeat
                    </option>
                    <option value="daily" className="bg-black">
                      Daily
                    </option>
                    <option value="weekly" className="bg-black">
                      Weekly
                    </option>
                    <option value="monthly" className="bg-black">
                      Monthly
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* buttons */}
            <div className="flex items-center justify-end mt-3 gap-3">
              <button
                type="reset"
                onClick={() => {
                  setShowForm(false);
                }}
                className="bg-white w-32 cursor-pointer text-black rounded p-2 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-white w-32 cursor-pointer hover:scale-105 text-black rounded p-2 font-semibold text-xl"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddForm;
