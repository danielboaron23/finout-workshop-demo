import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Badge-B1R_szee.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{a=t(),r(),o={title:`Atoms/Badge`,component:i,subcomponents:{ProductBadge:n},parameters:{layout:`padded`,docs:{description:{component:"Pill badges used in the Virtual Tags table. `FolderBadge` maps to the Figma **Badge / Status** (neutral solid: #f2f4f7 fill, #dee1e8 border, folder icon) and labels the folder a tag belongs to. `ProductBadge` maps to Figma **Badge / Product** with two variants — `blue` for Virtual Tag, `violet` for Relational Virtual Tag — and keeps the design's exact 1.241x table scale. Both use Geist Semibold (`font-geist`) labels on a fully-rounded pill."}}},argTypes:{label:{control:`text`}},args:{label:`Kubernetes`}},s={args:{label:`Kubernetes`}},c={render:()=>(0,a.jsx)(n,{label:`Virtual Tag`,variant:`blue`})},l={render:()=>(0,a.jsx)(n,{label:`Relational Virtual Tag`,variant:`violet`})},u={parameters:{docs:{description:{story:`All badge flavors as they appear together in the Virtual Tags table.`}}},render:()=>(0,a.jsxs)(`div`,{className:`flex gap-4 items-center flex-wrap`,children:[(0,a.jsx)(i,{label:`Kubernetes`}),(0,a.jsx)(i,{label:`Data Platform`}),(0,a.jsx)(n,{label:`Virtual Tag`,variant:`blue`}),(0,a.jsx)(n,{label:`Relational Virtual Tag`,variant:`violet`})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Kubernetes"
  }
}`,...s.parameters?.docs?.source},description:{story:`Neutral folder pill with the 16px folder icon — Figma "Badge / Status".`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <ProductBadge label="Virtual Tag" variant="blue" />
}`,...c.parameters?.docs?.source},description:{story:`Product pill for a plain Virtual Tag — blue set (#f5faff / #84caff / #194185).`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <ProductBadge label="Relational Virtual Tag" variant="violet" />
}`,...l.parameters?.docs?.source},description:{story:`Product pill for a Relational Virtual Tag — violet set (#ede9fc / #cabdf7 / #53389e).`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "All badge flavors as they appear together in the Virtual Tags table."
      }
    }
  },
  render: () => <div className="flex gap-4 items-center flex-wrap">
      <FolderBadge label="Kubernetes" />
      <FolderBadge label="Data Platform" />
      <ProductBadge label="Virtual Tag" variant="blue" />
      <ProductBadge label="Relational Virtual Tag" variant="violet" />
    </div>
}`,...u.parameters?.docs?.source}}},d=[`Folder`,`ProductBlue`,`ProductViolet`,`AllBadges`]})))()}f();export{u as AllBadges,s as Folder,c as ProductBlue,l as ProductViolet,d as __namedExportsOrder,o as default};