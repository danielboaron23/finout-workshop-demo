import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{t}from"./react-Z7gd5LxR.js";import{o as n}from"./iframe-BNXSiZRh.js";import{n as r,r as i,t as a}from"./Button-CxP-reH2.js";import{n as o,t as s}from"./Select-Be0OfL4t.js";import{n as c,t as l}from"./Input-CSJ4VZA3.js";function u(){let[e,t]=(0,f.useState)(``),n=e.trim().toLowerCase(),r=n===``?g:g.filter(e=>e.toLowerCase().includes(n));return(0,d.jsxs)(`div`,{className:`flex flex-col gap-[12px] items-start`,children:[(0,d.jsx)(l,{placeholder:`Search tags`,value:e,onChange:t}),(0,d.jsxs)(`ul`,{className:`flex flex-col gap-[4px]`,children:[r.map(e=>(0,d.jsx)(`li`,{className:`font-sans font-normal leading-[20px] text-[14px] text-text-primary`,children:e},e)),r.length===0&&(0,d.jsx)(`li`,{className:`font-sans font-normal leading-[20px] text-[14px] text-text-secondary`,children:`No results`})]})]})}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{d=n(),f=t(),c(),o(),i(),p={title:`Molecules/Search Input`,component:l,parameters:{layout:`padded`,docs:{description:{component:"Search field mapped to the Figma **Input** component (0:75867 instance): white field, `#eaecf0` border, 8px radius, 40px min height, 16px search icon, and Geist (`font-geist`) 14/20 text with `#475467` placeholder. Works uncontrolled by default, or controlled via `value` + `onChange` — the FolderMenu uses the controlled mode to live-filter its folder list. Default width is 350px (the table-toolbar size) with a 200px minimum."}}},argTypes:{placeholder:{control:`text`},width:{control:{type:`number`,min:200,max:600,step:10}},value:{control:!1},onChange:{control:!1}},args:{placeholder:`Search`,width:350}},m={},h={args:{width:326,placeholder:`Search`}},g=[`Kubernetes`,`Data Platform`,`Streaming`,`ML Training`,`Databases`,`Networking`],_={parameters:{docs:{description:{story:"Controlled mode (`value` + `onChange`): typing live-filters the list below — the exact pattern the FolderMenu popover uses for its folder list."}}},render:()=>(0,d.jsx)(u,{})},v={parameters:{layout:`fullscreen`,docs:{description:{story:`In context: the Virtual Tags table actions row — search + Folders select on the left, primary split CTA on the right.`}}},render:()=>(0,d.jsx)(`div`,{className:`bg-surface-primary flex items-center justify-center p-[24px] w-full`,children:(0,d.jsxs)(`div`,{className:`flex flex-1 items-center justify-between min-w-px`,children:[(0,d.jsxs)(`div`,{className:`flex gap-[8px] items-center`,children:[(0,d.jsx)(l,{placeholder:`Search`}),(0,d.jsx)(s,{label:`Folders`})]}),(0,d.jsxs)(a,{variant:`primary`,children:[`Create Virtual Tag`,(0,d.jsx)(r,{white:!0})]})]})})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`Uncontrolled toolbar search at the default 350px width.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    width: 326,
    placeholder: "Search"
  }
}`,...h.parameters?.docs?.source},description:{story:`Narrow variant — the 326px size used inside the FolderMenu popover.`,...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Controlled mode (\`value\` + \`onChange\`): typing live-filters the list below — the exact pattern the FolderMenu popover uses for its folder list."
      }
    }
  },
  render: () => <FilteringDemo />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "In context: the Virtual Tags table actions row — search + Folders select on the left, primary split CTA on the right."
      }
    }
  },
  render: () => <div className="bg-surface-primary flex items-center justify-center p-[24px] w-full">
      <div className="flex flex-1 items-center justify-between min-w-px">
        <div className="flex gap-[8px] items-center">
          <SearchInput placeholder="Search" />
          <Select label="Folders" />
        </div>
        <Button variant="primary">
          Create Virtual Tag
          <ChevronDown16 white />
        </Button>
      </div>
    </div>
}`,...v.parameters?.docs?.source}}},y=[`Default`,`MenuWidth`,`ControlledFiltering`,`TableToolbar`]})))()}b();export{_ as ControlledFiltering,m as Default,h as MenuWidth,v as TableToolbar,y as __namedExportsOrder,p as default};