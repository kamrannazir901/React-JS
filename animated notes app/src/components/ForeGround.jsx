import React, { useRef } from "react";
import Card from "./Card";
import { useCardContext } from "../context/CardMenuContext";
import { AnimatePresence, motion } from "motion/react";
import { div } from "motion/react-client";
import AddForm from "./AddForm";
import { MdAdd } from "react-icons/md";

const ForeGround = () => {
  const { notes, showForm, setShowForm } = useCardContext();
  const pinnedNotes = notes.filter((note) => note.isPinned);
  const otherNotes = notes.filter((note) => !note.isPinned);

  const dragArea = useRef();
  return (
    <div
      onClick={() => setShowForm(false)}
      ref={dragArea}
      className="container flex flex-col gap-12 relative p-4 w-full"
    >
      {/* add button */}
      <motion.div
        initial={{ scale: 0, borderColor: "green" }}
        animate={{
          scale: [0.8, 1, 0.8],
          borderColor: [
            "#ffff00",
            "#00ffff",
            "#ff69b4",
            "#00ff00",
            "#ffa500",
            "#ffffff",
          ],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        style={{
          borderWidth: "2px",
          borderStyle: "solid",
          borderColor: "green",
        }}
        onClick={(e) => {
          e.stopPropagation();
          setShowForm(!showForm);
        }}
        className="fixed cursor-pointer right-10 w-20 h-20 bg-black text-white rounded-full flex items-center justify-center"
      >
        <MdAdd size="50" />
      </motion.div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ scale: 0.5, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{
              scale: 0.8,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <AddForm />
          </motion.div>
        )}
      </AnimatePresence>

      {pinnedNotes.length !== 0 && (
        <p className="font-bold text-white text-2xl">Pinned</p>
      )}
      <div className="flex justify-center">
        <div className="mygrid">
          <AnimatePresence>
            {pinnedNotes.map((item, index) => (
              <motion.div
                key={item.id}
                // layout
                initial={{ scale: 0.5, rotate: 90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{
                  scale: 0.8,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                dragDirectionLock={true}
                dragConstraints={dragArea}
                onDragEnd={(e, info) => {
                  const {
                    point: { x, y },
                  } = info;
                }}
              >
                <Card {...item} dragArea={dragArea} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {otherNotes.length !== 0 && (
        <p className="font-bold text-white text-2xl">Notes</p>
      )}
      <div className="flex justify-center min-h-screen">
        <div className="mygrid">
          <AnimatePresence>
            {otherNotes.map((item, index) => (
              <motion.div
                key={item.id}
                // layout
                initial={{ scale: 0.5, rotate: 90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{
                  scale: 0.8,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                dragDirectionLock={true}
                dragConstraints={dragArea}
                onDragEnd={(e, info) => {
                  const {
                    point: { x, y },
                  } = info;
                }}
              >
                <Card {...item} dragArea={dragArea} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ForeGround;
