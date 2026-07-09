// DOM 元素获取工具，找不到时抛异常

/** 获取元素，找不到抛异常，返回非 null 类型 */
export function requireElement<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`element #${id} not found`);
  return el as T;
}

/** 查询选择器首个匹配，找不到抛异常 */
export function requireQuery<T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`element ${selector} not found`);
  return el;
}
