import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{t}from"./react-Z7gd5LxR.js";import{o as n}from"./iframe-BNXSiZRh.js";import{n as r,r as i,t as a}from"./Dropdown-CWjQ2IVQ.js";import{n as o,r as s,t as c}from"./Button-CxP-reH2.js";import{n as l,t as u}from"./Select-Be0OfL4t.js";function d(){let[e,t]=(0,p.useState)(`Service`);return(0,f.jsx)(a,{trigger:()=>(0,f.jsx)(u,{label:e,width:160}),children:n=>(0,f.jsx)(`div`,{className:`flex flex-col gap-[2px]`,children:[`Service`,`Account`,`Region`,`Team`].map(i=>(0,f.jsx)(r,{selected:i===e,onClick:()=>{t(i),n()},children:i},i))})})}var f,p,m,h,g,_,v;function y(){return(y=e((()=>{f=n(),p=t(),i(),l(),s(),m={title:`Atoms/Dropdown`,component:a,parameters:{layout:`padded`,docs:{description:{component:"Generic dropdown/popover pair mapped to the Figma **Menu** chrome: white panel, `#eaecf0` border, 8px radius, md drop shadow, 12px padding. `Dropdown` renders any trigger as-is (the render-prop receives the open state), opens the panel 8px below aligned left or right, and closes on outside click. `DropdownItem` is the standard menu row — Helvetica Neue 14/20, `hover:bg-neutral-50`, and a selected state in `#eff8ff` / `#1570ef`. Composed by FolderSelect, table row menus, and the MegaBill toolbars."}}},argTypes:{align:{control:`inline-radio`,options:[`left`,`right`]},trigger:{control:!1},children:{control:!1},panelClassName:{control:!1}},args:{trigger:()=>(0,f.jsx)(u,{label:`Group by`,width:160}),children:(0,f.jsxs)(`div`,{className:`flex flex-col gap-[2px]`,children:[(0,f.jsx)(r,{children:`Service`}),(0,f.jsx)(r,{children:`Account`}),(0,f.jsx)(r,{children:`Region`}),(0,f.jsx)(r,{children:`Team`})]})},decorators:[e=>(0,f.jsx)(`div`,{style:{minHeight:260},children:(0,f.jsx)(e,{})})]},h={},g={parameters:{docs:{description:{story:"Single-select pattern: the panel receives a `close` callback via the children render-prop; the picked row shows the `#eff8ff` / `#1570ef` selected state and updates the trigger label."}}},render:()=>(0,f.jsx)(d,{})},_={parameters:{docs:{description:{story:'`align="right"` anchors the panel to the trigger\'s right edge — used for actions on the far end of a toolbar, so the menu never overflows the viewport.'}}},render:()=>(0,f.jsx)(`div`,{className:`flex justify-end`,children:(0,f.jsx)(a,{align:`right`,trigger:()=>(0,f.jsxs)(c,{variant:`tertiary`,children:[`Actions`,(0,f.jsx)(o,{})]}),children:(0,f.jsxs)(`div`,{className:`flex flex-col gap-[2px]`,children:[(0,f.jsx)(r,{children:`Rename`}),(0,f.jsx)(r,{children:`Duplicate`}),(0,f.jsx)(r,{children:`Delete`})]})})})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`Click the trigger to open the Menu panel; click anywhere outside to close.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Single-select pattern: the panel receives a \`close\` callback via the children render-prop; the picked row shows the \`#eff8ff\` / \`#1570ef\` selected state and updates the trigger label."
      }
    }
  },
  render: () => <SelectedDemo />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: '\`align="right"\` anchors the panel to the trigger\\'s right edge — used for actions on the far end of a toolbar, so the menu never overflows the viewport.'
      }
    }
  },
  render: () => <div className="flex justify-end">
      <Dropdown align="right" trigger={() => <Button variant="tertiary">
            Actions
            <ChevronDown16 />
          </Button>}>
        <div className="flex flex-col gap-[2px]">
          <DropdownItem>Rename</DropdownItem>
          <DropdownItem>Duplicate</DropdownItem>
          <DropdownItem>Delete</DropdownItem>
        </div>
      </Dropdown>
    </div>
}`,..._.parameters?.docs?.source}}},v=[`Default`,`SelectedItem`,`RightAligned`]})))()}y();export{h as Default,_ as RightAligned,g as SelectedItem,v as __namedExportsOrder,m as default};