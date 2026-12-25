import { StaticImageData } from 'next/image';
import userPic1 from '../../../../public/teepee_fire.png'
import userPic2 from '../../../../public/teepeeFireLayout.png'
export type Step = { label: string; text: string }
export type Block = { heading: string; paragraphs?: string[]; steps?: Step[] }
export type Article = {
  title: string
  tags: string[]
  videoId?: string
  ar: Block[]
  en: Block[]
  related: { label: string; href: string }[]
  image1 : StaticImageData
  image2: StaticImageData
}


export const FallbackArticle: Article = {
  title: 'Teepee Fire - نار الخيمة الهرمية',
  tags: ['Fun', 'Camping', 'Cubs'],
  videoId: '2wHKvWHWU48',
  related: [
    { label: 'Fires', href: '/resorces/fires' },
    { label: 'Star Fire', href: '/resorces/star-fire' },
  ],
  ar: [
    {
      heading: 'ما هي نار الخيمة الهرمية؟',
      paragraphs: [
        'هل تعرفون خيام الهنود الحمر القديمة؟ النار الهرمية تشبهها تماماً! هي النار المفضلة للأشبال لأنها تبدو كمنزل صغير مضيء مصنوع من الخشب.',
        'نبني هذه النار لنشعر بالدفء ولنحكي القصص حولها، والأهم من ذلك، هي النار السحرية التي نستخدمها لشواء المارشميلو! لكي تنجح النار، يجب أن نسمح لها بالتنفس، فلا نخنقها بالكثير من الخشب مرة واحدة.',
      ],
    },
    {
      heading: 'كيف نبني منزل النار',
      steps: [
        { label: 'السجادة (الحرّاق)', text: 'ضع كومة ناعمة من الأوراق الجافة أو العشب في الوسط. هذا هو فراش النار الصغيرة.' },
        { label: 'الجدران (الوقيد)', text: 'استخدم عيداناً صغيرة لتبني خيمة فوق السجادة. أسندها على بعضها مثل الهرم.' },
        { label: 'الباب', text: 'لا تنسَ ترك مساحة صغيرة مفتوحة (باب) لكي تدخل الريح وتساعد النار على التنفس والنمو.' },
        { label: 'الإشعال', text: 'نُشعل السجادة من خلال الباب. ستتسلق النار الجدران وتكبر!' },
        { label: 'السقف (الوقود)', text: 'عندما تصبح النار قوية، نضيف بلطف عيداناً أكبر لتقوية سقف المنزل.' },
      ],
    },
    {
      heading: 'قواعد سلامة الأشبال',
      steps: [
        { label: 'دائرة الأمان', text: 'تخيل "دائرة سحرية" حول النار (على بعد 3 خطوات كبيرة). ممنوع الجري أو اللعب داخل هذه الدائرة.' },
        { label: 'حارس الرمل', text: 'بدلاً من الماء، نضع دلو رمل حارساً بجانبنا. الرمل هو أفضل طريقة "لتنويم" النار لأنه يغطيها مثل البطانية الثقيلة.' },
        { label: 'منع الشرر الطائر', text: 'لا ترمِ أبداً أشياء في النار (مثل البلاستيك أو الأوراق الخضراء) تجعلها تفرقع وترسل شرراً نحو ملابسك.' },
        { label: 'تنويم النار', text: 'عندما ننتهي، نستخدم الرمل لتغطية النار تماماً. لا نغادر المكان حتى تُدفن النار وتنام بأمان تحت الرمل.' },
        { label: 'لا تكن وحدك أبداً', text: 'النار صديقة فقط عندما يراقبها القائد. لا تشعل النار أو تضع فيها حطباً بدون إذن.' },
      ],
    },
  ],
  en: [
    {
      heading: 'What is a Teepee Fire?',
      paragraphs: [
        'Do you know the tents of the Native Americans? The Teepee Fire looks exactly like them! It is the favorite fire for Cubs because it looks like a glowing little house made of wood.',
        'We build this fire to stay warm, tell stories, and most importantly, it is the magic fire used for roasting marshmallows! For the fire to work, we must let it breathe, so we don\u2019t choke it with too much wood at once.',
      ],
    },
    {
      heading: 'How to Build a Fire House',
      steps: [
        { label: 'The Carpet (Tinder)', text: 'Put a fluffy pile of dry leaves or grass in the middle. This is the bed for the baby fire.' },
        { label: 'The Walls (Kindling)', text: 'Use small sticks to build a tent over the carpet. Lean them together like a pyramid.' },
        { label: 'The Door', text: 'Don\u2019t forget to leave a small open space (a door) so the wind can visit the fire and help it grow.' },
        { label: 'Light it Up', text: 'We light the carpet through the door. The fire climbs up the walls!' },
        { label: 'The Roof (Fuel)', text: 'When the fire is strong, we gently add bigger sticks to make the roof stronger.' },
      ],
    },
    {
      heading: 'Cub Scout Safety Rules',
      steps: [
        { label: 'The Safety Circle', text: 'Imagine a "Magic Circle" around the fire (about 3 big steps away). No running or playing games inside this circle.' },
        { label: 'The Sand Guard', text: 'Instead of water, we keep a bucket of sand standing guard. Sand is the best way to put a fire to sleep because it covers it like a heavy blanket.' },
        { label: 'No Flying Sparks', text: 'Never throw things into the fire (like plastic or leaves) that make it pop or send sparks flying at your uniform.' },
        { label: 'Putting it to Sleep', text: 'When we are done, we use the sand to cover the fire completely. We don\u2019t leave until the fire is buried and sleeping safely under the sand.' },
        { label: 'Never Alone', text: 'Fire is a friend only when a Leader is watching. Never start or feed a fire without permission.' },
      ],
    },
  ],
  image1 : userPic1,
  image2 : userPic2
}