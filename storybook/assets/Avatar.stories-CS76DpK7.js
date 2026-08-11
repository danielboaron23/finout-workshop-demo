import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,t as r}from"./Avatar-C0P8dLf7.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{i=t(),n(),a={title:`Atoms/Avatar`,component:r,parameters:{layout:`padded`,docs:{description:{component:'The "created by" identity circle from the Virtual Tags table, mapped to the Figma **Avatar** component. A 40px circle on the light `#f3f5f8` surface that renders either user initials (Helvetica Neue / `font-sans` Medium 14, `text-text-primary`) or, when no initials are given, the Finout fab logo as a system/service fallback.'}}},argTypes:{initials:{control:`text`}}},o={args:{initials:`DB`}},s={args:{}},c={parameters:{docs:{description:{story:`Mixed creators as they appear down the table's Created By column.`}}},render:()=>(0,i.jsxs)(`div`,{className:`flex gap-3 items-center`,children:[(0,i.jsx)(r,{initials:`DB`}),(0,i.jsx)(r,{initials:`AK`}),(0,i.jsx)(r,{initials:`RS`}),(0,i.jsx)(r,{})]})},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    initials: "DB"
  }
}`,...o.parameters?.docs?.source},description:{story:`Human user — two-letter initials centered in the circle.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...s.parameters?.docs?.source},description:{story:`No initials — falls back to the Finout fab icon (tags created by the system).`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Mixed creators as they appear down the table's Created By column."
      }
    }
  },
  render: () => <div className="flex gap-3 items-center">
      <Avatar initials="DB" />
      <Avatar initials="AK" />
      <Avatar initials="RS" />
      <Avatar />
    </div>
}`,...c.parameters?.docs?.source}}},l=[`Initials`,`FinoutFallback`,`Group`]})))()}u();export{s as FinoutFallback,c as Group,o as Initials,l as __namedExportsOrder,a as default};