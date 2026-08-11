import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./FilterChip-CeaAtVkP.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{c=t(),a(),l={title:`Molecules/Filter Chip`,component:o,subcomponents:{SearchAnomalies:n,DotsMenuButton:i},parameters:{layout:`padded`,docs:{description:{component:"Filter controls from the Anomalies toolbar, mapped to the Figma **Buttons variants** set: white chip, `#cfcece` border, 8px radius, Helvetica Neue Medium 14 label in `#0d0d0d` with a 16px caret-down. `active` swaps the label to the switcher's blue `#1570ef` to mark an applied filter, and an optional leading `icon` (e.g. `CalendarIcon18`) supports the date-range chip. The file also ships the toolbar's companions: `SearchAnomalies` (225px search field, controllable) `DotsMenuButton` (36px overflow menu), and `FilterSeparator` (1px `#eaecf0` divider)."}}},argTypes:{children:{control:`text`},active:{control:`boolean`},icon:{control:!1}},args:{children:`Anomaly Type`,active:!1}},u={},d={args:{children:`Severity`,active:!0}},f={args:{icon:(0,c.jsx)(s,{}),children:`Nov 13, 2025 - Dec 13, 2025`}},p={render:()=>(0,c.jsx)(n,{})},m={render:()=>(0,c.jsx)(i,{})},h={parameters:{layout:`fullscreen`,docs:{description:{story:`The composed Anomalies filter toolbar: date chip, filter chips split by the 1px separator, then search and the overflow menu — the wrap-or-scroll row from the layout contract.`}}},render:()=>(0,c.jsxs)(`div`,{className:`flex flex-wrap gap-[8px] items-center p-[24px]`,children:[(0,c.jsx)(o,{icon:(0,c.jsx)(s,{}),children:`Nov 13, 2025 - Dec 13, 2025`}),(0,c.jsx)(r,{}),(0,c.jsx)(o,{active:!0,children:`Anomaly Type`}),(0,c.jsx)(o,{children:`Severity`}),(0,c.jsx)(o,{children:`Cost Center`}),(0,c.jsx)(r,{}),(0,c.jsx)(n,{}),(0,c.jsx)(i,{})]})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source},description:{story:"Resting chip — dark `#0d0d0d` label + caret.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Severity",
    active: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Applied filter — label switches to the active blue `#1570ef`.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <CalendarIcon18 />,
    children: "Nov 13, 2025 - Dec 13, 2025"
  }
}`,...f.parameters?.docs?.source},description:{story:`Date-range chip with the leading 18px calendar icon.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <SearchAnomalies />
}`,...p.parameters?.docs?.source},description:{story:"The 225px anomalies search field (uncontrolled here; supports `value`/`onChange`).",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <DotsMenuButton />
}`,...m.parameters?.docs?.source},description:{story:`36px three-dots overflow-menu trigger from the right edge of the toolbar.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "The composed Anomalies filter toolbar: date chip, filter chips split by the 1px separator, then search and the overflow menu — the wrap-or-scroll row from the layout contract."
      }
    }
  },
  render: () => <div className="flex flex-wrap gap-[8px] items-center p-[24px]">
      <FilterChip icon={<CalendarIcon18 />}>Nov 13, 2025 - Dec 13, 2025</FilterChip>
      <FilterSeparator />
      <FilterChip active>Anomaly Type</FilterChip>
      <FilterChip>Severity</FilterChip>
      <FilterChip>Cost Center</FilterChip>
      <FilterSeparator />
      <SearchAnomalies />
      <DotsMenuButton />
    </div>
}`,...h.parameters?.docs?.source}}},g=[`Default`,`Active`,`WithCalendarIcon`,`SearchField`,`DotsMenu`,`ToolbarRow`]})))()}_();export{d as Active,u as Default,m as DotsMenu,p as SearchField,h as ToolbarRow,f as WithCalendarIcon,g as __namedExportsOrder,l as default};