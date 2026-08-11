import{n as e}from"./rolldown-runtime-CsOFd3vK.js";import{o as t}from"./iframe-BNXSiZRh.js";import{n,r,t as i}from"./Toast-hAr2ux8S.js";import{r as a,t as o}from"./Button-CxP-reH2.js";var s,c,l,u;function d(){return(d=e((()=>{s=t(),a(),n(),c={title:`Atoms/Toast`,component:i,parameters:{layout:`padded`,docs:{description:{component:"Minimal toast system for the demo product experience: a dark `#101828` pill, white Helvetica Neue 14 text, and an optional blue `#84caff` **Undo** action, floating bottom-center with the md drop shadow. Mount `<Toaster />` once (app layout or story), then call `showToast(message, { undo })` from anywhere — toasts stack and auto-dismiss after 4 seconds; pressing Undo runs the callback and dismisses immediately. There is no direct Figma component — it reuses the dark-surface + Helvetica tokens from the system."}}}},l={parameters:{docs:{description:{story:"Click the buttons to fire real toasts (they appear bottom-center and auto-dismiss after 4s). The second trigger passes an `undo` callback, which adds the blue Undo action — pressing it fires a follow-up toast. The Button atom is presentational (no onClick), so the demo attaches the handler on a wrapper."}}},render:()=>(0,s.jsxs)(`div`,{className:`flex gap-[12px] items-center flex-wrap`,children:[(0,s.jsx)(`span`,{onClick:()=>r(`Anomaly alert saved`),children:(0,s.jsx)(o,{variant:`primary`,children:`Show toast`})}),(0,s.jsx)(`span`,{onClick:()=>r(`Virtual tag deleted`,{undo:()=>r(`Virtual tag restored`)}),children:(0,s.jsx)(o,{variant:`tertiary`,children:`Show toast with Undo`})}),(0,s.jsx)(i,{})]})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Click the buttons to fire real toasts (they appear bottom-center and auto-dismiss after 4s). The second trigger passes an \`undo\` callback, which adds the blue Undo action — pressing it fires a follow-up toast. The Button atom is presentational (no onClick), so the demo attaches the handler on a wrapper."
      }
    }
  },
  render: () => <div className="flex gap-[12px] items-center flex-wrap">
      <span onClick={() => showToast("Anomaly alert saved")}>
        <Button variant="primary">Show toast</Button>
      </span>
      <span onClick={() => showToast("Virtual tag deleted", {
      undo: () => showToast("Virtual tag restored")
    })}>
        <Button variant="tertiary">Show toast with Undo</Button>
      </span>
      <Toaster />
    </div>
}`,...l.parameters?.docs?.source}}},u=[`Interactive`]})))()}d();export{l as Interactive,u as __namedExportsOrder,c as default};