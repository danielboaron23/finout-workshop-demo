import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Button-CxP-reH2.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a=t(),r(),o={title:`Atoms/Button`,component:i,parameters:{layout:`padded`,docs:{description:{component:"The core Finout action button, mapped 1:1 to the Figma **Button** components. Five variants cover the whole action hierarchy: `primary` (#1570ef fill), `secondary` (blue outline), `tertiary` (neutral #d0d5dd outline), `ghost` (borderless), and `link` (text-only #175cd3). Chrome is shared across variants: 36px min height, 8px radius, Helvetica Neue (`font-sans`) Medium 14/20, 8px gap for optional icons such as `ChevronDown16`. The atom is purely presentational — it takes no `onClick`/`href`; navigation CTAs in the product use `WidgetButton` (Atoms/Widget Button) or the KPI card's `ctaHref` pattern."}}},argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`ghost`,`link`],description:`Visual hierarchy of the action`},children:{control:`text`},className:{control:!1}},args:{children:`Button`,variant:`primary`}},s={args:{variant:`primary`,children:`Save`}},c={args:{variant:`secondary`,children:`Secondary`}},l={args:{variant:`tertiary`,children:`Tertiary`}},u={args:{variant:`ghost`,children:`Ghost`}},d={name:`Link`,args:{variant:`link`,children:`Link button`}},f={parameters:{docs:{description:{story:"Split-action pattern from the Virtual Tags header: label + `ChevronDown16` icon (white on primary, dark on outlined variants)."}}},render:()=>(0,a.jsxs)(`div`,{className:`flex gap-4 items-center flex-wrap`,children:[(0,a.jsxs)(i,{variant:`primary`,children:[`Create Virtual Tag`,(0,a.jsx)(n,{white:!0})]}),(0,a.jsxs)(i,{variant:`tertiary`,children:[`Group by`,(0,a.jsx)(n,{})]})]})},p={parameters:{docs:{description:{story:"ctaHref-style usage: the `link` variant styled as an inline navigation CTA. Note the Button atom itself has no `href` prop — real navigation in the product goes through `WidgetButton href` / `KpiCard ctaHref`, which render a Next.js `<Link>` with button chrome."}}},render:()=>(0,a.jsxs)(`div`,{className:`flex gap-4 items-center`,children:[(0,a.jsx)(i,{variant:`link`,children:`View all anomalies`}),(0,a.jsxs)(i,{variant:`link`,children:[`Investigate in MegaBill`,(0,a.jsx)(n,{})]})]})},m={parameters:{docs:{description:{story:`The full action hierarchy side by side, in priority order.`}}},render:()=>(0,a.jsxs)(`div`,{className:`flex gap-4 items-center flex-wrap`,children:[(0,a.jsx)(i,{variant:`primary`,children:`Primary`}),(0,a.jsx)(i,{variant:`secondary`,children:`Secondary`}),(0,a.jsx)(i,{variant:`tertiary`,children:`Tertiary`}),(0,a.jsx)(i,{variant:`ghost`,children:`Ghost`}),(0,a.jsx)(i,{variant:`link`,children:`Link`})]})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    children: "Save"
  }
}`,...s.parameters?.docs?.source},description:{story:`Main call to action — one per view (e.g. "Create Virtual Tag", "Save").`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Secondary"
  }
}`,...c.parameters?.docs?.source},description:{story:`Emphasized alternative action — blue #1570ef outline, #175cd3 text.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "tertiary",
    children: "Tertiary"
  }
}`,...l.parameters?.docs?.source},description:{story:`Neutral action — #d0d5dd outline, #101828 text (e.g. "Cancel").`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost",
    children: "Ghost"
  }
}`,...u.parameters?.docs?.source},description:{story:`Borderless action for dense toolbars.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Link",
  args: {
    variant: "link",
    children: "Link button"
  }
}`,...d.parameters?.docs?.source},description:{story:`Text-only action in link blue #175cd3.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Split-action pattern from the Virtual Tags header: label + \`ChevronDown16\` icon (white on primary, dark on outlined variants)."
      }
    }
  },
  render: () => <div className="flex gap-4 items-center flex-wrap">
      <Button variant="primary">
        Create Virtual Tag
        <ChevronDown16 white />
      </Button>
      <Button variant="tertiary">
        Group by
        <ChevronDown16 />
      </Button>
    </div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "ctaHref-style usage: the \`link\` variant styled as an inline navigation CTA. Note the Button atom itself has no \`href\` prop — real navigation in the product goes through \`WidgetButton href\` / \`KpiCard ctaHref\`, which render a Next.js \`<Link>\` with button chrome."
      }
    }
  },
  render: () => <div className="flex gap-4 items-center">
      <Button variant="link">View all anomalies</Button>
      <Button variant="link">
        Investigate in MegaBill
        <ChevronDown16 />
      </Button>
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The full action hierarchy side by side, in priority order."
      }
    }
  },
  render: () => <div className="flex gap-4 items-center flex-wrap">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
}`,...m.parameters?.docs?.source}}},h=[`Primary`,`Secondary`,`Tertiary`,`Ghost`,`LinkButton`,`WithChevron`,`AsLink`,`AllVariants`]})))()}g();export{m as AllVariants,p as AsLink,u as Ghost,d as LinkButton,s as Primary,c as Secondary,l as Tertiary,f as WithChevron,h as __namedExportsOrder,o as default};