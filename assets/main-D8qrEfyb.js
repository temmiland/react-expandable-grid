import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-CVHk_ux-.js";import{t as r}from"./jsx-runtime-CKGfaFLx.js";var i;function e(){return(e=n((()=>{i=t()})))()}var o,s,c;function l(){return(l=n((()=>{o=a(t(),1),e(),s=r(),c=({elements:a,expandableElementWidthInPx:n,fbJustifyContent:t=`space-between`,defaultSelectedIndex:r=void 0})=>{let[e,c]=function(){let a=i.useRef(null),[n,t]=i.useState(0);return i.useEffect(()=>{let n=a.current;if(!n)return;let r=()=>{t(n.clientWidth)};return window.addEventListener(`resize`,r),r(),()=>window.removeEventListener(`resize`,r)},[]),[n,a]}(),[l,u]=o.useState(r+1),d=Math.floor(e/n),f=Math.ceil(a.length/d);l!==void 0&&l>a.length&&u(1);let p=a=>{u(l===a?void 0:a)},m=n=>{let t=a[n-1].expandableElement;return s.jsx(`div`,{className:`expandable expandable-`+n,role:`button`,tabIndex:0,onClick:()=>p(n),onKeyDown:a=>{(a.key===`Enter`||a.key===` `)&&(a.preventDefault(),p(n))},children:s.jsx(t,{currentIndex:n})},`expandable-`+n)},h=n=>{let t=a[n-1].expandedElement;return s.jsx(`div`,{className:`expanded expanded-`+n,style:{display:l?`block`:`none`,width:`100%`},children:s.jsx(`div`,{children:s.jsx(t,{currentIndex:l,close:()=>p(void 0)})},`expanded-`+n)})};return s.jsx(`div`,{className:`expandable-grid`,ref:c,style:{display:`flex`,flexWrap:`wrap`,justifyContent:t},children:a.map((n,t)=>{let r=t+1===a.length,i=Math.ceil(l/d);return d*i===t+1||i===f&&r?s.jsxs(o.Fragment,{children:[m(t+1),h(t+1)]},`grid-item-`+(t+1)):m(t+1)})})},c.__docgenInfo={description:`A grid component that renders a collection of expandable elements.
@param {ExpandableGridProps} props - Props for the ExpandableGrid component.
@returns {React.ReactElement} - JSX element representing the ExpandableGrid component.`,methods:[],displayName:`ExpandableGrid`,props:{elements:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
	expandableElement: React.FC<{
		currentIndex: number | undefined
	}>;
	expandedElement: React.FC<{
		currentIndex: number | undefined,
		close: () => void
	}>;
}`,signature:{properties:[{key:`expandableElement`,value:{name:`ReactFC`,raw:`React.FC<{
	currentIndex: number | undefined
}>`,elements:[{name:`signature`,type:`object`,raw:`{
	currentIndex: number | undefined
}`,signature:{properties:[{key:`currentIndex`,value:{name:`union`,raw:`number | undefined`,elements:[{name:`number`},{name:`undefined`}],required:!0}}]}}],required:!0}},{key:`expandedElement`,value:{name:`ReactFC`,raw:`React.FC<{
	currentIndex: number | undefined,
	close: () => void
}>`,elements:[{name:`signature`,type:`object`,raw:`{
	currentIndex: number | undefined,
	close: () => void
}`,signature:{properties:[{key:`currentIndex`,value:{name:`union`,raw:`number | undefined`,elements:[{name:`number`},{name:`undefined`}],required:!0}},{key:`close`,value:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}},required:!0}}]}}],required:!0}}]}}],raw:`ExpandableElement[]`},description:``},expandableElementWidthInPx:{required:!0,tsType:{name:`number`},description:``},fbJustifyContent:{required:!1,tsType:{name:`union`,raw:`'space-between' | 'space-around' | 'space-evenly'`,elements:[{name:`literal`,value:`'space-between'`},{name:`literal`,value:`'space-around'`},{name:`literal`,value:`'space-evenly'`}]},description:``,defaultValue:{value:`'space-between'`,computed:!1}},defaultSelectedIndex:{required:!1,tsType:{name:`union`,raw:`number | undefined`,elements:[{name:`number`},{name:`undefined`}]},description:``,defaultValue:{value:`undefined`,computed:!0}}}}})))()}var u;function d(){return(d=n((()=>{l(),u=c})))()}function f(){return(f=n((()=>{d()})))()}export{u as n,d as r,f as t};