import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as e,t as r}from"./main-D8qrEfyb.js";var i,a;function o(){return(o=n((()=>{r(),i=t(),a=({size:n,elements:t,fbJustifyContent:r})=>i.jsx(e,{elements:Array(t).fill({expandableElement:({currentIndex:t})=>i.jsxs(`div`,{style:{width:n,height:n,background:`red`,color:`white`,marginTop:10},children:[`Expandable `,t]}),expandedElement:({currentIndex:t,close:e})=>i.jsxs(`div`,{style:{width:`100%`,height:n,background:`blue`,color:`white`,marginTop:10},children:[`Expanded `,t,i.jsx(`button`,{onClick:e,children:`Close`})]})}),expandableElementWidthInPx:n,fbJustifyContent:r,defaultSelectedIndex:1}),a.__docgenInfo={description:``,methods:[],displayName:`Simple`,props:{size:{required:!0,tsType:{name:`number`},description:``},elements:{required:!0,tsType:{name:`number`},description:``},fbJustifyContent:{required:!0,tsType:{name:`union`,raw:`'space-between' | 'space-around' | 'space-evenly'`,elements:[{name:`literal`,value:`'space-between'`},{name:`literal`,value:`'space-around'`},{name:`literal`,value:`'space-evenly'`}]},description:``}}}})))()}var s,c,l;function u(){return(u=n((()=>{o(),s={title:`Examples/Simple`,component:a,tags:[`autodocs`],argTypes:{fbJustifyContent:{options:[`space-between`,`space-around`,`space-evenly`],control:{type:`select`}}},parameters:{docs:{source:{code:`<ExpandableGrid
    elements={ Array<ExpandableElement>(15).fill({
        expandableElement: ({ currentIndex }) => (
            <div style={ {
                width: 300,
                height: 300,
                background: 'red',
                color: 'white',
                marginTop: 10
            } }>
                { 'Expandable ' }
                { currentIndex }
            </div>
        ),
        expandedElement: ({ currentIndex, close }) => (
            <div style={ {
                width: '100%',
                height: 300,
                background: 'blue',
                color: 'white',
                marginTop: 10
            } }>
                { 'Expanded ' }
                { currentIndex }
                <button onClick={ close }>{ 'Close' }</button>
            </div>
        )
    }) }
    expandableElementWidthInPx={ 300 }
    fbJustifyContent='space-between'
/>
`}}}},c={args:{size:150,elements:15,fbJustifyContent:`space-between`}},l=[`Standard`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 150,
    elements: 15,
    fbJustifyContent: 'space-between'
  }
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Standard,l as __namedExportsOrder,s as default};