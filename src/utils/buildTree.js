export const buildTree = (list) => {
  const tree = [];
  const map = {};
  list.forEach((item) => {
    map[item.value] = { ...item, children: [] };
  });

  list.forEach((item) => {
    const parent = map[item.parent];
    if (parent) {
      parent.children.push(map[item.value]);
    } else {
      tree.push(map[item.value]);
    }
  });
  return tree;
};
