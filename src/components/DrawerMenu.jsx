import { motion } from 'framer-motion';

const drawerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.08 } },
  exit: { opacity: 0, transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const itemVariants = {
  hidden: { x: -200, opacity: 0 },
  visible: { x: 0, opacity: 1 },
  exit: { x: -200, opacity: 0 },
};

export default function DrawerMenu({ onClose, menuItems, scrollToSection }) {
  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    scrollToSection && scrollToSection({ preventDefault: () => {} }, id); // simulate event
    onClose();
  };

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 bottom-0 top-[80px] bg-black bg-opacity-40 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed inset-x-0 top-[80px] bg-white/90 backdrop-blur-md shadow-xl z-50 flex flex-col p-6 space-y-4 rounded-b-lg"
        variants={drawerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            variants={itemVariants}
            transition={{ delay: 0.05 * index, type: "tween", duration: 0.3 }}
          >
            <button
              type="button"
              className="block text-left w-full text-lg font-medium py-2 px-4 rounded hover:bg-blue-50 transition-colors text-gray-700"
              onClick={() => handleClick(item.href)}
            >
              {item.name}
            </button>
          </motion.div>
        ))}
        <motion.div
          variants={itemVariants}
          transition={{ delay: 0.05 * menuItems.length, type: "tween", duration: 0.3 }}
        >
          <button
            className="mt-2 w-full py-3 bg-blue-600 text-white font-bold rounded-lg"
            onClick={onClose}
          >
            Identifícate
          </button>
        </motion.div>
      </motion.div>
    </>
  );
}
