import React from 'react';
import {Closing,Facts,FileCard,Group,Header,Photos,Row,Rows,Paragraph,Callout,TextLink} from '@instinct/files';
import data from './data.json';
import im0 from './photos/packaging-study.png';
import im1 from './photos/lina-lockup-cream.png';
import im2 from './photos/mariam-studio.png';
import im3 from './photos/lina-post-01.png';
import im4 from './photos/lina-post-02.png';
import im5 from './photos/lina-post-03.png';
import im6 from './photos/lina-post-04.png';
import im7 from './photos/lina-post-05.png';
import im8 from './photos/lina-post-06.png';
import im9 from './photos/lina-post-07.png';
import im10 from './photos/lina-post-08.png';
import im11 from './photos/lina-post-09.png';
import im12 from './photos/lina-post-10.png';
import im13 from './photos/lina-post-11.png';
import im14 from './photos/lina-post-12.png';
const artwork=[im3,im4,im5,im6,im7,im8,im9,im10,im11,im12,im13,im14];
export function App(){return <FileCard lang="ar" dir="rtl">
<Header title="لينة، عناية على مهلك" fact="حملة سكين كير من تسع مراحل" intro="دراسة إبداعية لهوية عناية بالبشرة تختار وضوح المعلومة بدل ضغط المثالية."/>
<Photos label="تصور عبوات لينة" items={[{src:im0,alt:'رسم أصلي لعبوة مضخة وعلبة كريم بألوان مشمشية وتوتية'}]}/>
<Callout title="تصور إبداعي، مش منتج متاح">لينة اسم عمل لبراند افتراضي. العبوات رسوم، ولا توجد تركيبة أو اختبارات أو اعتماد أو مخزون أو نتائج فعلية. الأرقام سيناريوهات توضيحية، مش أسعار سوق أو وعود أرباح. الاسم محتاج فحص علامة تجارية.</Callout>
<Group label="الفكرة" heading="المعلومة قبل السلة">
<Paragraph>مش سباق منتجات. الحملة بتخاطب بالغات وبتشجع السؤال وقراءة البيانات، من غير علاج أو تفتيح أو قبل وبعد. الجمهور ده فرضية تصميم محتاجة اختبار، مش نتيجة بحث سوق.</Paragraph>
<Photos label="هوية لينة" items={[{src:im1,alt:'شعار لينة التوتي على أرضية عاجية بجانبه شكل بيضاوي وردي'}]}/>
<Facts items={[{label:'الصوت',value:'مصري، هادي ومباشر'},{label:'الألوان',value:'توتي ومشمشي وعاجي'},{label:'الخط',value:'نوتو سانس عربي'},{label:'الهوية',value:'رسوم أصلية، بلا صور مخزون'}]}/></Group>
<Group label="الأعمال" heading="اثنا عشر بوستا جاهزا للعرض">
<Paragraph>الأعمال المنفردة نظيفة بصريا، وسياقها هنا واضح: دي دراسة بورتفوليو وليست إعلانات بيع لمنتجات موجودة. افتحي أي تصميم عشان تشوفيه كامل، واستخدمي الأسهم للتنقل.</Paragraph>
<Photos label="بوستات لينة" title="حملة لينة" layout="strip" items={data.posts.map((p,i)=>({src:artwork[i],alt:`${p.n}. ${p.title}`}))}/>
<Rows>{data.posts.map(p=><Row key={p.n} number={p.n} name={p.title} detail={p.caption}/>)}</Rows>
</Group>
<Group label="حسابات افتراضية" heading="الربح مش في شكل العبوة">
<Callout title="مش دراسة أسعار أو طلب مثبت">كل القيم بالجنيه المصري ومدخلات تعليمية قابلة للتعديل. النموذج يستبعد الضرائب والتمويل والمخزون العامل. تكلفة التأسيس منفصلة عن ربح التشغيل.</Callout>
<Rows>
<Row name="متوسط طلب افتراضي" value="٦٥٠ جنيه" detail="منتج وتعبئة ٢٧٠، شحن ٤٠، دفع ٢٠، مرتجعات ٢٠، واكتساب ١٠٠. المتبقي ٢٠٠ جنيه قبل الثابت."/>
<Row name="التكاليف الثابتة شهريا" value="٤٥ ألف جنيه" detail="مخصص افتراضي شامل خدمات وتشغيل وتوظيف، مش عروض أجور أو موردين."/>
<Row name="١٥٠ طلبا في الشهر" value="خسارة ١٥ ألف" detail="سيناريو منخفض، مش نتيجة فعلية."/>
<Row name="٣٠٠ طلب في الشهر" value="ربح تشغيل ١٥ ألف" detail="قبل الضرائب والتأسيس والبنود المستبعدة، مش وعد أداء."/>
<Row name="٥٠٠ طلب في الشهر" value="ربح تشغيل ٥٥ ألف" detail="نفس هامش الطلب المفترض، من غير إثبات إن حجم الطلب ده ممكن."/>
<Row name="التعادل التشغيلي" value="٢٢٥ طلبا شهريا" detail="بشرط هامش ٢٠٠ جنيه وثابت ٤٥ ألف. زيادة اكتساب الطلب ٥٠ جنيه تصفر ربح السيناريو الأساسي."/>
<Row name="تأسيس واحتياطي ثابت مبسط" value="٢٥٥ ألف جنيه" detail="١٢٠ ألف تأسيس مع ثلاثة أشهر ثابتة بقيمة ١٣٥ ألف. لا يشمل مخزون التشغيل أو الضرائب، وليس احتياج تمويل نهائيا."/>
</Rows></Group>
<Group label="المنهج" heading="التسع مراحل">{data.stages.map(s=><div key={s.n} className="lina-stage"><h3>{s.n}. {s.title}</h3>{s.blocks.slice(0,3).map(b=><Paragraph key={b.title}><strong>{b.title}: </strong>{b.text}</Paragraph>)}</div>)}</Group>
<Group label="الشخصية والفيلم" heading="مريم، مرسومة مش ناطقة">
<Photos label="شخصية مريم" items={[{src:im2,alt:'شخصية مرسومة ثابتة بملابس مشمشية وخلفية عاجية'}]}/>
<Paragraph>مريم شخصية خيالية مرسومة في أربع خلفيات. النص مكتوب فقط، لا صوت مولد ولا تحريك شفاه. الفيلم المنفذ ملف منفصل صامت مدته ثلاثون ثانية، من ست لقطات بحركة هادية وتلاشيات.</Paragraph></Group>
<Group label="المصادر وحدود الاستخدام" heading="قبل أي إطلاق حقيقي">
<Paragraph>يلزم منتج حقيقي موثق، ومراجعة مختص محلي للتراخيص والملصق والادعاءات، وعروض موردين ومراجعة محاسب ومحام. المسودات قابلة للتحرير لكنها مش عقود جاهزة للتوقيع.</Paragraph>
<Paragraph>اتراجعت صفحات إدارة الغذاء والدواء الأمريكية كمرجع عام لعدم تضليل الادعاءات، مش كقانون مصري أو موافقة على أي منتج.</Paragraph>
<Paragraph><TextLink href="https://www.fda.gov/cosmetics/cosmetics-labeling/cosmetics-labeling-claims">مرجع الادعاءات</TextLink>، <TextLink href="https://www.fda.gov/cosmetics/cosmetics-labeling/cosmetics-labeling-regulations">مرجع الملصقات</TextLink></Paragraph>
<Paragraph>كل الملفات الأصلية والكابشنات وتقويم ثلاثين يوما والنموذج والفيديو ومسودات التشغيل موجودة في الأرشيف المرفق بالمحادثة. مفيش متجر أو نموذج جمع بيانات في الصفحة.</Paragraph>
</Group>
<Closing>دراسة بورتفوليو، ٢١ نوفمبر ٢٠٢٦. لا إطلاق ولا إنفاق ولا مراسلات خارجية. الصفحة خاصة بحسابك.</Closing>
</FileCard>}
