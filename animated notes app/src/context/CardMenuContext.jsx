import { createContext, useContext, useEffect, useRef, useState } from "react";

export const cardColors = [
  "bg-purple-900",
  "bg-amber-800",
  "bg-violet-800",
  "bg-slate-800",
  "bg-sky-800",
  "bg-pink-900",
  "bg-red-900",
  "bg-green-800",
  "bg-blue-900",
  "bg-orange-900",
];

export const rawCards = [
  {
    id: 1,
    title: "React Hooks Deep Dive",
    content:
      "Understand useEffect, useMemo, and custom hooks to optimize component behavior and side effects.",
    bgColor: cardColors[0],
  },
  {
    id: 2,
    title: "UI Improvements for Dashboard",
    content:
      "Polish the sidebar and topbar. Add dark mode toggle and responsive layout improvements using Tailwind.",
    labels: ["ui-design"],
    bgColor: cardColors[1],
  },
  {
    id: 3,
    title: "Client Meeting Summary",
    content:
      "Summarized points from today's Zoom call. Key concerns were performance, branding, and timeline clarity.",
    labels: ["meetings"],
    bgColor: cardColors[2],
  },
  {
    id: 4,
    title: "Mindset Boost",
    content:
      "You’ve come far — don’t stop now. Be consistent and reflect often. Tiny improvements build huge results.",
    labels: ["motivation"],
    bgColor: cardColors[3],
  },
];

export const cardsData = rawCards.map((card) => ({
  ...card,
  isPinned: false,
}));

export const cardColorMap = {
  "bg-purple-900": "#4c1d95",
  "bg-amber-800": "#92400e",
  "bg-violet-800": "#5b21b6",
  "bg-slate-800": "#1e293b",
  "bg-sky-800": "#075985",
  "bg-pink-900": "#831843",
  "bg-red-900": "#7f1d1d",
  "bg-green-800": "#166534",
  "bg-blue-900": "#1e3a8a",
  "bg-orange-900": "#7c2d12",
};

const generalTags = [
  "Work",
  "Personal",
  "Urgent",
  "In Progress",
  "Completed",
  "Review",
  "Idea",
  "Research",
  "Important",
  "Archive",
  "Draft",
  "To-Do",
  "Note",
  "Reminder",
  "Low Priority",
];

const CardMenuContext = createContext();

export const useCardContext = () => useContext(CardMenuContext);

export const CardMenuProvider = ({ children }) => {
  const menuRef = useRef(null);
  const [notes, setNotes] = useState(cardsData);
  const [tags, setTags] = useState(generalTags);
  const [showForm, setShowForm] = useState(false);
  const [menuData, setMenuData] = useState({
    type: "",
    x: 0,
    y: 0,
    cardId: null,
  });

  const [labelnote, setLabelNote] = useState({
    showForm: false,
    labelValue: "",
  });

  const [reminderData, setReminderData] = useState({
    show: false,
    date: "",
    time: "",
    repeat: "",
  });

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    newLabel: "",
    selectedTags: [],
    color: "bg-purple-900",
    timer: { date: "", time: "", repeat: "" },
  });

  useEffect(() => {
    if (!menuRef.current || !menuData?.type) return;

    const menuRect = menuRef.current.getBoundingClientRect();

    if (window.innerWidth - menuRect.right < 0) {
      const n = Number(window.innerWidth - menuRect.right);

      setMenuData((pre) => {
        return { ...pre, x: pre.x + n };
      });
    }

    if (window.innerHeight - menuRect.bottom < 0) {
      const n = Number(window.innerHeight - menuRect.bottom);

      setMenuData((pre) => {
        return { ...pre, y: n };
      });
    }
  }, [menuData]);

  const handleMenu = (e, type, id, cardRef) => {
    if (id === menuData.cardId && type === menuData.type) return;

    const cardRect = cardRef.current.getBoundingClientRect();

    const clickX = e.clientX - cardRect.left;
    const clickY = e.clientY - cardRect.top;

    setMenuData({
      type,
      x: clickX,
      y: clickY,
      cardId: id,
    });
  };

  const deleteCard = (cardid) => {
    setNotes((prev) => prev.filter((item, i) => item.id !== cardid));
  };

  const copyCard = (cardid) => {
    const index = notes.findIndex((item, i) => item.id === cardid);

    const copiedItem = notes.find((item, i) => item.id === cardid);

    const newCard = {
      ...copiedItem,
      id: Date.now(),
      title: copiedItem.title + " (copy)",
    };

    const updatedNotes = [
      ...notes.slice(0, index + 1),
      newCard,
      ...notes.slice(index + 1),
    ];

    setNotes(updatedNotes);
  };

  const changeColor = (cardid, colorId) => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid ? { ...item, bgColor: cardColors[colorId] } : item
      )
    );
  };

  const changeLabel = (cardid) => {
    if (labelnote.labelValue.trim() === "") return;
    setNotes((prev) =>
      prev.map((item, i) => {
        if (item.id !== cardid) return item;

        const allLabels = new Set(item?.labels?.map((t) => t.toLowerCase()));

        if (!allLabels.has(labelnote.labelValue.toLowerCase())) {
          return {
            ...item,
            labels: [...(item.labels || []), labelnote.labelValue],
          };
        }
        return {
          ...item,
          labels: [...(item.labels || [])],
        };
      })
    );

    setTags((prev) => {
      const lowerSet = new Set(prev.map((t) => t.toLowerCase()));
      if (!lowerSet.has(labelnote.labelValue.toLowerCase())) {
        return [labelnote.labelValue, ...prev];
      }
      return prev;
    });

    setLabelNote({ labelValue: "", showForm: true });
  };

  const changeLabelByTagId = (cardid, tagid) => {
    const tagvalue = tags[tagid];
    if (tagvalue.trim() === "") return;
    setNotes((prev) =>
      prev.map((item, i) => {
        if (item.id !== cardid) return item;

        const allLabels = new Set(item?.labels?.map((t) => t.toLowerCase()));

        if (!allLabels.has(tagvalue.toLowerCase())) {
          return {
            ...item,
            labels: [...(item.labels || []), tagvalue],
          };
        } else {
          const updatedLabels = (item.labels || []).filter(
            (tag) => tag.toLowerCase() !== tagvalue.toLowerCase()
          );

          return {
            ...item,
            labels: [...(updatedLabels || [])],
          };
        }
      })
    );
  };

  const deleteLabel = (cardid, labelid) => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid
          ? {
              ...item,
              labels: item.labels?.filter((_, Lindex) => Lindex !== labelid),
            }
          : item
      )
    );
  };

  const hideMenu = () => {
    setMenuData({
      type: "",
      x: 0,
      y: 0,
      cardId: null,
    });
  };

  const pinCard = (cardid) => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid ? { ...item, isPinned: !item.isPinned } : item
      )
    );
  };

  const addNewNote = () => {
    const d = formData.timer.date;
    const t = formData.timer.time;
    let msg = "";
    if (
      formData.timer.date.trim() !== "" &&
      formData.timer.time.trim() !== ""
    ) {
      const now = new Date(`${d}T${t}`);
      msg = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
    }

    setNotes((notes) => {
      return [
        {
          id: Date.now(),
          title: formData.title,
          content: formData.desc,
          labels: formData.selectedTags,
          bgColor: formData.color || cardColors[0],
          reminder: {
            ...formData.timer,
            message: msg || "",
            isRepeat: formData?.timer?.repeat?.trim() !== "" || false,
          },
        },
        ...notes,
      ];
    });

    setShowForm(false);
    setFormData({
      title: "",
      desc: "",
      newLabel: "",
      selectedTags: [],
      color: "",
      timer: { date: "", time: "", repeat: "" },
    });
  };

  const changeReminder = (cardid) => {
    if (reminderData.date.trim() === "" && reminderData.time.trim() === "")
      return;
    const d = reminderData.date || new Date().toISOString().split("T")[0];
    const t = reminderData.time || new Date().toTimeString().split(" ")[0];

    const now = new Date(`${d}T${t}`);
    const msg = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);

    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid
          ? {
              ...item,
              reminder: {
                date: d,
                time: t,
                repeat: reminderData.repeat,
                message: msg,
                isRepeat: reminderData?.repeat?.trim() !== "" || false,
              },
            }
          : item
      )
    );
  };

  const deleteReminder = (cardid) => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid ? { ...item, reminder: {} } : item
      )
    );
  };

  const editTitle = (cardid, newtitle = "") => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid ? { ...item, title: newtitle } : item
      )
    );
  };

  const editDesc = (cardid, newdesc = "") => {
    setNotes((prev) =>
      prev.map((item, i) =>
        item.id === cardid ? { ...item, content: newdesc } : item
      )
    );
  };

  const values = {
    editTitle,
    editDesc,
    changeReminder,
    menuData,
    handleMenu,
    menuRef,
    notes,
    setNotes,
    deleteCard,
    copyCard,
    cardColors,
    changeColor,
    labelnote,
    setLabelNote,
    changeLabel,
    hideMenu,
    pinCard,
    deleteReminder,
    tags,
    setTags,
    deleteLabel,
    changeLabelByTagId,
    formData,
    setFormData,
    showForm,
    setShowForm,
    addNewNote,
    reminderData,
    setReminderData,
  };

  return (
    <CardMenuContext.Provider value={values}>
      {children}
    </CardMenuContext.Provider>
  );
};
