import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{t}from"./react-Z7gd5LxR.js";import{o as n}from"./iframe-BNXSiZRh.js";import{n as r,r as i,t as a}from"./Toast-hAr2ux8S.js";import{n as o,t as s}from"./Select-Be0OfL4t.js";import{n as c,t as l}from"./FolderSelect-B0zn_zzc.js";function u(){let[e,t]=(0,f.useState)(null);return(0,d.jsxs)(`div`,{className:`flex flex-col gap-[12px] items-start`,children:[(0,d.jsx)(l,{folders:g,value:e,onChange:t,onNewFolder:()=>i(`New folder flow is next in the workshop`)}),(0,d.jsxs)(`p`,{className:`font-sans font-normal leading-[20px] text-[14px] text-text-secondary`,children:[`Active folder filter: `,e??`none`]}),(0,d.jsx)(a,{})]})}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{d=n(),f=t(),o(),c(),r(),p={title:`Molecules/Select`,component:s,subcomponents:{FolderSelect:l},parameters:{layout:`padded`,docs:{description:{component:"Select trigger mapped to the Figma **Select & Combobox** component (0:75868 instance) — the same field chrome as the Input (white, `#eaecf0` border, 8px radius, 40px min height) with a Geist 14 label and `ChevronDown16`. `Select` on its own is just the trigger; `FolderSelect` composes it with the **Menu** popover (0:75885): clicking opens the FolderMenu left-aligned 8px below the trigger (never statically overlaid), picking a folder updates the trigger label, and picking it again clears the filter."}}},argTypes:{label:{control:`text`},width:{control:{type:`number`,min:100,max:400,step:10}},onClick:{control:!1}},args:{label:`Folders`,width:140}},m={},h={args:{label:`Group by: Service`,width:200}},g=[`Kubernetes`,`Data Platform`,`Streaming`,`ML Training`,`Databases`,`Networking`],_={parameters:{docs:{description:{story:`Click the trigger to open the FolderMenu dropdown (left-aligned, 8px below — per the design contract it is never statically overlaid on the table). The popover's search live-filters the folder list; selecting a folder puts its name on the trigger, re-selecting it clears back to “Folders”, and “New folder” fires its callback (a toast here).`}}},render:()=>(0,d.jsx)(u,{}),decorators:[e=>(0,d.jsx)(`div`,{style:{minHeight:420},children:(0,d.jsx)(e,{})})]},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`The bare trigger at its default 140px toolbar width.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Group by: Service",
    width: 200
  }
}`,...h.parameters?.docs?.source},description:{story:`Wider trigger with a contextual label.`,...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Click the trigger to open the FolderMenu dropdown (left-aligned, 8px below — per the design contract it is never statically overlaid on the table). The popover's search live-filters the folder list; selecting a folder puts its name on the trigger, re-selecting it clears back to “Folders”, and “New folder” fires its callback (a toast here)."
      }
    }
  },
  render: () => <FolderSelectDemo />,
  decorators: [Story => <div style={{
    minHeight: 420
  }}>
        <Story />
      </div>]
}`,..._.parameters?.docs?.source}}},v=[`Default`,`CustomWidth`,`WithFolderMenu`]})))()}y();export{h as CustomWidth,m as Default,_ as WithFolderMenu,v as __namedExportsOrder,p as default};