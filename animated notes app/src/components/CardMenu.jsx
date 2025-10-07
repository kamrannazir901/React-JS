import React, { useEffect, useRef, useState } from "react";
import { useCardContext } from "../context/CardMenuContext";
import { MdAdd, MdCheck, MdSearch } from "react-icons/md";

function getTimeNow() {
  const now = new Date();
  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return formattedTime;
}

const data = {
  more: [
    { label: "Delete note", type: "delete" },
    { label: "Add label", type: "addLabel" },
    { label: "Make a copy", type: "copy" },
  ],
  timer: [
    { label: `Tomorrow (${getTimeNow()})`, type: "today" },
    { label: `Daily (${getTimeNow()})`, type: "daily" },
    { label: "Customize", type: "customize" },
  ],
};
const CardMenu = () => {
  const labelRef = useRef();
  const [userData, setUserData] = useState({});

  const {
    menuRef,
    labelnote,
    changeReminder,
    setLabelNote,
    menuData,
    deleteCard,
    copyCard,
    cardColors,
    changeColor,
    changeLabel,
    hideMenu,
    tags,
    setTags,
    notes,
    setMenuData,
    changeLabelByTagId,
    reminderData,
    setReminderData,
  } = useCardContext();
  const menuItems = data[menuData.type] || [];

  const handleClick = (type, colorId) => {
    switch (type) {
      case "delete":
        deleteCard(menuData.cardId);
        hideMenu();

        break;
      case "addLabel":
        if (labelnote.showForm) {
          changeLabel(menuData.cardId);
          // hideMenu();
        } else {
          setLabelNote({ showForm: true, labelValue: "" });
        }

        break;
      case "copy":
        copyCard(menuData.cardId);
        hideMenu();

        break;
      case "color":
        changeColor(menuData.cardId, colorId);
        break;
      case "customize":
        if (reminderData.show) {
          // changeReminder(menuData.cardId);
          return;
        } else {
          setReminderData((prev) => ({ ...prev, show: true }));
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    changeReminder(menuData.cardId);
  }, [reminderData]);

  useEffect(() => {
    if (labelnote.showForm) {
      labelRef.current?.focus();
    }
  }, [labelnote]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        hideMenu();
        setLabelNote({ labelValue: "", showForm: false });
        setReminderData({ date: "", time: "", repeat: "", show: false });
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const note = notes.find((item) => item.id === menuData.cardId);
    setUserData(note);
    if (note?.reminder) {
      setReminderData((prev) => ({ ...prev, ...note.reminder }));
    }
  }, [menuData.cardId]);

  useEffect(() => {
    const note = notes.find((item) => item.id === menuData.cardId);
    setUserData(note);
  }, [menuData.cardId, notes]);

  return (
    <div
      ref={menuRef}
      className="absolute z-10 border rounded-[10px]  overflow-hidden text-white bg-zinc-900 min-w-[150px] max-w-[250px]"
      style={{
        left: `${menuData.x}px`,
        top: menuData.y > 0 ? "100%" : "auto",
        bottom: menuData.y < 0 ? "100%" : "auto",
      }}
    >
      {!labelnote.showForm && !reminderData.show && (
        <div className="flex flex-col">
          {menuItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item.type)}
              className="hover:bg-zinc-800  cursor-pointer px-4 py-3"
            >
              {item.label}
            </div>
          ))}
        </div>
      )}

      {/* label area */}

      {labelnote.showForm && (
        <div className="flex flex-col py-3 ">
          <h2 className="px-4">Label note</h2>
          <div className="flex items-center bg-aber-100/50 px-4">
            <input
              ref={labelRef}
              type="text"
              value={labelnote.labelValue}
              onChange={(e) =>
                setLabelNote((prev) => ({
                  ...prev,
                  labelValue: e.target.value,
                }))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleClick("addLabel");
                }
              }}
              placeholder="Enter label name"
              className="outline-none py-2 text-white text-sm"
            />
            <MdSearch size={24} className="text-[#656565]" />
          </div>
          <div className=" pb-2 overflow-hidden overflow-y-auto max-h-[100px]">
            {tags
              .filter((tag) =>
                tag.toLowerCase().includes(labelnote.labelValue.toLowerCase())
              )
              .map((tag, i) => {
                return (
                  <div
                    key={i}
                    onClick={() => {
                      changeLabelByTagId(menuData.cardId, i);
                    }}
                    className="flex cursor-pointer px-4 hover:bg-[#656565] items-center gap-2 text-sm"
                  >
                    <span
                      style={{
                        border: userData?.labels?.some(
                          (t) => t.toLowerCase() === tag.toLowerCase()
                        )
                          ? "1px green solid"
                          : "1px #656565 solid",
                      }}
                      className="w-4 shrink-0 h-4 overflow-hidden bg-black fex items-center justify-center"
                    >
                      {userData?.labels?.some(
                        (t) => t.toLowerCase() === tag.toLowerCase()
                      ) && (
                        <MdCheck
                          size={22}
                          className="bg-black text-2xl relative top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2"
                        />
                      )}
                    </span>
                    <span className="capitalize truncate">{tag}</span>
                  </div>
                );
              })}
          </div>
          {labelnote.labelValue !== "" && (
            <div
              onClick={() => handleClick("addLabel")}
              className="flex items-start border-t border-[#656565] pt-3 px-3"
            >
              <MdAdd size={24} className="mt-[-4px] bg-amer-100 shrink-0" />
              <span className="text-sm leading-none break-all">
                Create {`'${labelnote.labelValue}'`}
              </span>
            </div>
          )}
        </div>
      )}

      {/* reminder form */}
      {reminderData.show && (
        <div className="flex flex-col gap-3 py-2">
          <p className="font-semibold px-3"> Set reminder</p>

          <div>
            <input
              type="date"
              value={reminderData.date}
              onChange={(e) => {
                setReminderData((prev) => ({ ...prev, date: e.target.value }));
                handleClick("customize");
              }}
              min={new Date().toISOString().split("T")[0]}
              className="pb-2 px-3 w-full border-b "
            />
          </div>
          <div>
            <input
              value={reminderData.time}
              onChange={(e) => {
                setReminderData((prev) => ({ ...prev, time: e.target.value }));
                handleClick("customize");
              }}
              type="time"
              className="pb-2 px-3 w-full border-b "
            />
          </div>
          <div className="px-4">
            <select
              value={reminderData.repeat}
              onChange={(e) => {
                setReminderData((prev) => ({
                  ...prev,
                  repeat: e.target.value,
                }));
                handleClick("customize");
              }}
              className="w-full"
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
      )}

      {/* colors */}
      <div
        className={`${
          menuData.type === "colors" ? "grid p-2" : "hidden"
        } grid-cols-5 gap-2`}
      >
        {cardColors.map((color, index) => {
          return (
            <div
              onClick={() => handleClick("color", index)}
              key={index}
              className={`w-10 border border-transparent hover:border-white ${
                userData.bgColor === color ? "border-white" : ""
              } h-10 rounded-full ${color} `}
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default CardMenu;
