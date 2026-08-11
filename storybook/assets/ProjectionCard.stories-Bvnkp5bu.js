import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./ProjectionCard-BZQALEyB.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{u=t(),r(),d={title:`Molecules/Projection Card`,component:o,parameters:{layout:`padded`,docs:{description:{component:'Year-end cost projection card from the Home dashboard, mapped to Figma **"Projectes costs"** (1652×232) → Trend projection numerics. Same widget chrome as the other home cards (white, `#eaecf0` border, drop shadow, 8px radius, min-height 232px): a provider logo in a 50px tile, the shared 18/26 widget title with a 12px projection-period caption, a centered "Total Trend Projection" label over the 24px bold value, and a full-width WidgetButton CTA. Four provider cards — AWS, Google Cloud, Azure, OpenAI — form the equal-width row.'}}},argTypes:{title:{control:`text`},caption:{control:`text`},label:{control:`text`},value:{control:`text`},cta:{control:`text`},logo:{control:!1},className:{control:!1}}},f=[e=>(0,u.jsx)(`div`,{style:{maxWidth:400},children:(0,u.jsx)(e,{})})],p={args:{logo:(0,u.jsx)(l,{}),value:`$1,233,539`,cta:`Go to AWS dashboard`},decorators:f},m={args:{logo:(0,u.jsx)(i,{}),value:`$267,732`,cta:`Go to GCP dashboard`},decorators:f},h={args:{logo:(0,u.jsx)(a,{}),value:`$367,123`,cta:`Go to Azure dashboard`},decorators:f},g={args:{logo:(0,u.jsx)(n,{}),value:`$152,125`,cta:`Go to OpenAI dashboard`},decorators:f},_={parameters:{layout:`fullscreen`,docs:{description:{story:"The full projection row (`ProjectionCardsRow` with `DEFAULT_PROJECTION_CARDS`): equal-width `minmax(280px,1fr)` grid columns that fill the row at any width."}}},args:{...s[0]},render:()=>(0,u.jsx)(`div`,{className:`p-[24px]`,children:(0,u.jsx)(c,{cards:s})})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    logo: <AwsLogo />,
    value: "$1,233,539",
    cta: "Go to AWS dashboard"
  },
  decorators: singleCardWidth
}`,...p.parameters?.docs?.source},description:{story:`AWS projection — logo tile + default title/caption/label props.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    logo: <GcpLogo />,
    value: "$267,732",
    cta: "Go to GCP dashboard"
  },
  decorators: singleCardWidth
}`,...m.parameters?.docs?.source},description:{story:`Google Cloud projection.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    logo: <AzureLogo />,
    value: "$367,123",
    cta: "Go to Azure dashboard"
  },
  decorators: singleCardWidth
}`,...h.parameters?.docs?.source},description:{story:`Azure projection.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    logo: <OpenAiLogo />,
    value: "$152,125",
    cta: "Go to OpenAI dashboard"
  },
  decorators: singleCardWidth
}`,...g.parameters?.docs?.source},description:{story:`OpenAI projection — LLM spend is a first-class provider in Finout.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "The full projection row (\`ProjectionCardsRow\` with \`DEFAULT_PROJECTION_CARDS\`): equal-width \`minmax(280px,1fr)\` grid columns that fill the row at any width."
      }
    }
  },
  args: {
    ...DEFAULT_PROJECTION_CARDS[0]
  },
  render: () => <div className="p-[24px]">
      <ProjectionCardsRow cards={DEFAULT_PROJECTION_CARDS} />
    </div>
}`,..._.parameters?.docs?.source}}},v=[`Aws`,`GoogleCloud`,`Azure`,`OpenAi`,`FourCardRow`]})))()}y();export{p as Aws,h as Azure,_ as FourCardRow,m as GoogleCloud,g as OpenAi,v as __namedExportsOrder,d as default};