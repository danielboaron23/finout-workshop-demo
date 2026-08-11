import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,t as r}from"./Drawer-CkLxktlN.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{i=t(),n(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Molecules/Drawer`,component:r,parameters:{layout:`padded`,docs:{description:{component:"Collapsible form section from the anomaly alert form, mapped to Figma **Horizontal Drawer** (e.g. 1:13394): a white `surface-primary` card with `border-light` border, 8px radius and 12px padding; a 24px tertiary chevron icon-button next to a Body/Medium 16/24 title and an optional 14/20 gray description. The drawer mounts open and the chevron toggles the content area (rotating -90° when collapsed, with `aria-expanded` kept in sync). The open state is internal — there is no prop to start collapsed."}}},argTypes:{title:{control:`text`},description:{control:`text`},children:{control:!1},className:{control:!1}},args:{title:`Alert name`,children:(0,i.jsx)(`p`,{className:`font-sans font-normal leading-[20px] text-[14px] text-text-secondary`,children:`Drawer body content — form fields render here.`})},decorators:[e=>(0,i.jsx)(`div`,{style:{maxWidth:698},children:(0,i.jsx)(e,{})})]},l={},u={args:{title:`Thresholds`,description:`Define when a cost deviation becomes an anomaly alert.`}},d={parameters:{docs:{description:{story:"The play function clicks the chevron icon-button, leaving the drawer in its collapsed state (chevron rotated -90°, body unmounted, `aria-expanded=false`). The drawer always mounts open — collapse is only reachable through this interaction, not a prop."}}},args:{title:`Time interval`,description:`Collapsed via the play function — press the chevron to expand again.`},play:async({canvasElement:e})=>{let t=s(e),n=t.getByRole(`button`,{expanded:!0});await o.click(n),await a(t.getByRole(`button`,{expanded:!1})).toBeVisible()}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source},description:{story:`Default state — the drawer mounts open; click the chevron to collapse/expand.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Thresholds",
    description: "Define when a cost deviation becomes an anomaly alert."
  }
}`,...u.parameters?.docs?.source},description:{story:`With the optional 14/20 gray description under the title.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The play function clicks the chevron icon-button, leaving the drawer in its collapsed state (chevron rotated -90°, body unmounted, \`aria-expanded=false\`). The drawer always mounts open — collapse is only reachable through this interaction, not a prop."
      }
    }
  },
  args: {
    title: "Time interval",
    description: "Collapsed via the play function — press the chevron to expand again."
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", {
      expanded: true
    });
    await userEvent.click(toggle);
    await expect(canvas.getByRole("button", {
      expanded: false
    })).toBeVisible();
  }
}`,...d.parameters?.docs?.source}}},f=[`Open`,`WithDescription`,`CollapseInteraction`]})))()}p();export{d as CollapseInteraction,l as Open,u as WithDescription,f as __namedExportsOrder,c as default};