import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { content } from "@/constants/content";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const SazaedoIimori = () => {
  const [language, setLanguage] = useState<"ja" | "en">("ja");

  const sections = {
    ja: [
      {
        title: "さざえ堂と飯盛家",
        content: "山主飯盛本家当主　飯盛正日（いいもりまさにち）"
      },
      {
        title: "飯盛家と飯盛山正宗寺",
        content: "私が幼少の頃、伯父叔母などから\n「このさざえ堂は二百年になったら必ず国宝になる。」\nと言われたことが強く記憶に残っていたが、果して建立二百年目（寛政八年1796）に当たる昨年平成七年六月に、国重要文化財に指定された。\nこのことは、我が生涯にとって最大の感激である。\n\n飯盛家の現住居は、旧飯盛山正宗寺（しょうそうじ）そのものであり、さざえ堂よりも五十年ほど古いとされている。\nもともと飯盛山正宗寺は、歴代の領主より宗像神社（現厳島神社/いつくしまじんじゃ）の別当として、飯盛山霊域を拝領し、神仏混合によって守護し続けてきたものである。\n正宗寺最後の住職は私の曾祖父に当たる僧宗潤（そうじゅん）であり、後に名を飯盛正隆（まさたか）と改めた。\n\n戊辰戦争に下級武士として従軍した、祖父佐藤正信（まさのぶ/湊町大字原在住の元藩医佐藤青龍の次男で白川戦線にて負傷）は、妻きん（滝沢字坂下在住の渡部しんの娘で正隆の姪）と共に、戦後正隆の養子となった。\n明治初年の神仏分離令に際し、檀家のない寺でもあったので、廃寺して神道をとり、正信は厳島神社初代の宮司となった。\n\nこれにより、仏殿は神殿となり、本尊彌陀仏、さざえ堂三十三観音像、庭前の唐金大仏（一丈六尺）等は、他寺院に移転された。\nまた、飯盛山の所領は新政府から地券により購入、登記を受けるためには大なる資金が必要となった。\nこの資金を調達するため、我家は貧窮を極めた由であるが、円通三匝堂（えんつうさんそうどう/通称さざえ堂）、宇賀神堂は本宅の付属の建物として、境内は宅地として所有管理することとなったのである。\nまた厳島神社は郷社の社格を与えられその境内は村役場の管理する所となった。\n\n第二次大戦後、本神社は、宗教法人神社庁の系列下で、滝沢部落の崇敬人総代以下が守護管理している。"
      },
      {
        title: "戊辰敗戦後の飯盛家と飯盛山",
        content: "祖父正信は、家計を助けるため一時単身沼尻（ぬまじり）硫黄鉱山の帳場に職を求め、明治二十一年（1888）の磐梯山大噴火に際会したが、命拾いして帰宅したそうである。\n祖母きんは、さざえ堂脇に茶店（現飯盛本店の原点）を営み、家族は農耕蓄養に従事する等、第二次大戦後の生活建て直しにも似た様相であった。\nしかし、飯盛山の参詣客も会津以外の地からだんだん増加することにより、社堂の管理、店舗の経営を主とする家業を確立していった。\n\nその間に、正信長男正利（まさとし）は郡役所に奉職、次男正光（まさみつ）は家に残り農耕、牛馬の飼育に、三男正成（まさなり）は陸軍士官に、四男正章（まさあきら）は鉱山技師にと志を立てた。\n\n戊辰戦争以来、さざえ堂は顧みる人も少なく、屋根の修理もままならず狐狸の巣と形容せられるまでに荒れ果てた由である。\n\nついでながら、飯盛山の白虎隊墓所は、明治四年（1871）に仮埋葬の地妙国寺（みょうこくじ）から自刃の地飯盛山に改葬された時に、祖父正信が松平公に約二反歩を献上寄附したものである。\nさらに、昭和三年の拡張に際しては、先々代伯父正利が約二反歩を追加献上寄附した。\nいずれも、地租は飯盛家が第二次大戦終戦まで納めていたが、戦後、財産税などの関係から財団法人弔霊義会に移管せられた。"
      },
      {
        title: "明治二十三年のさざえ堂大修理",
        content: "明治二十三年（1890）には冨田治作（とみたじさく）氏をはじめとする会津有志の方々が発起人となり、広く寄附を集めて、白虎隊士合葬の墓を自刃十九士銘々の墓に改葬された。\nこれと同時に、荒廃したさざえ堂にも大修理が施され窮状を脱することができた。\n\nこの時、堂内には観音像なきあと、旧藩士出身彫刻家大橋知伸（おおはしちしん）田中治八（たなかじはち）両氏の手による白虎隊十九士の霊像が祀られ、拝観者が堂内を巡って参拝できるようにした。\nしかし、明治三十七年（1904）に至り、参拝客がさざえ堂の入場者のみに限定せられる不利を解消するため、\n霊像は隣接する宇賀神堂（うがじんどう/厳島神社の傍社として五穀の神を祭った二間四方のお堂。\n寛文年間〈1661～1677〉建立）内に並立合祀せられた。\nそして、さざえ堂内には、替って会津藩子弟の道徳教本として第八代容敬（かたたか）公の命により編纂された「皇朝二十四孝」（こうちょうにじゅうしこう）の絵額が\n掲げられ今日にいたっている。"
      },
      {
        title: "大正年間と昭和初期",
        content: "大正四年（1915）には屋根葺替（ふきかえ）工事がなされた。\n大正七年祖父正信没後、その長男正利が跡を継いだが、昭和四年地元一箕村長在職中に死去した。\nその跡は三男である私の父正成が継ぐことになった。\n正成は、陸軍中佐退役後大阪市役所十年間の奉職を経て、昭和六年（1931）に帰郷してその事業に当たった。\nこの際本家は、従来病人続出（結核等）の弊を防ぐため、正宗寺以来の曲屋（まがりや）を取り除き現状のように改築した。\n\n昭和七年には、さざえ堂従来のこけら葺き屋根の上に銅板を重ねて葺き、耐久を図り面目を一新した。"
      },
      {
        title: "大東亜戦争後",
        content: "昭和二十八年（1953）には、永年経過のため傾斜が甚だしくなった堂宇の引起し工事を、地元の金田作四郎（かねださくしろう）大工の手に依り行った。\n補強材、金具締め等により傾斜はほぼ復旧し、昭和三十九年の新潟地震（会津地方は震度四～五）にもよく耐え凌いだ。"
      },
      {
        title: "昭和四十年の学術調査",
        content: "さざえ堂が世界的に認められたのは、昭和四十年（1965）日本大学理工学部教授故小林文次（こばやしぶんじ）博士の学術実測調査によってである。\n当時文部技官であった現日本大学工学部教授佐藤平（さとうひとし）工学博士が、小林教授に会津さざえ堂の情報を提供したことが発端となった。\n小林教授は、この二重らせんスロープ構造の建築に魅せられて、実測調査をはじめとし、国内のさざえ堂、さらに世界のらせん形建築について研究を拡め、これを学会に発表された。\nそして、会津さざえ堂は\n「世界唯一の二重らせんスロープを持つ木造建築」であり、\n「模倣ではなく天才的な創造」と評価されたのである。\n\nこの実測調査は、当初市当局に持ちかけられたが、予算の関係で当家が進んでお願いした。この年の夏期休暇に、教授以下研究室ＯＢで当時文化庁建造物課勤務の丸山時男技官はじめ四～五名の研究室の学生が二十日間当家に合宿し、寝食を共にして作業に専念した。\n当時私は自衛官存職中で不在であったが、家内が本店経営の傍ら、中学生の娘二人を手伝わせて食事宿泊の一切を世話した。\n今でも当時を思い出しては、先生や学生の皆さんに、手料理を喜んでもらったことが忘れられないと語っている。\n\nちなみに、学術調査の翌昭和四十一年には、会津鶴ヶ城の再建大工事が竣工し、飯盛本店新館（展望台約七五坪）も落成した。"
      },
      {
        title: "小林文次博士の推論と評価",
        content: "博士は推論として、「さざえ堂二重らせんの発想は、日本の仏堂建築の伝統から突如として異質の構想が生まれたとは考えられない。\n享保五年（1721）の洋書解禁によりオランダから輸入された洋書の中に、秋田藩主で画家であった佐竹曙山（さたけしょざん）のスケッチ帳にある二重らせん階段の原図がある。\nこれはロンドン出版のモクソン（1627～1700）著の写しであり、これを通じて一部に知られている事実があった。これは遠くダビンチにまでつながっているものであり、これらとさざえ堂とのつながりはさだかではない。\nしかし、西欧の例が単なる通路であったのに対し、中心部に観音像を配し、あたかもライトのグーゲンハイム美術館を思わせるような会津さざえ堂は単なる模倣ではなく天才的な創造と見るべきである。」と述べられている。\n\nなお、私等が先々代伯父正利、先代父正成から伝えられた説によれば、考案者郁堂（いくどう）和尚は、当時江戸をはじめ諸国にあったさざえ堂にならい、建立の構想を練っていた時、或夜二重紙縒り（にじゅうこより）の夢を見て「これだ」とこの構造を思いついたという。\n私の小学生の頃（昭和初期）でも、紙縒りは手工の時間に実習させられたものであり、二重、多重の紙縒りも教えられたことを思えば、あながち不自然な発想ではないと感じている。\n\n昭和五十八年（1983）に教授が病を得て六五歳にて早世されたことは返す返すも残念である。"
      },
      {
        title: "昭和五十年屋根大修理",
        content: "昭和四十五年（1970）、私は、自衛官生活18年間で定年退職、帰郷して家業に戻った。\n\n昭和四十七年から三ヶ年に亘り大屋根、庇屋根、向拝（こうばい/玄関にあたる。）屋根の抜本的修理を行った。\nすなわち、垂木（たるき）の交換追加補強、野地板更新、銅板総葺替え等である。\n湊町柄澤（みなとまちへざわ）の渡部丑吉（わたなべうしきち）大工、花春町の渡部守男（わたなべもりお）屋根職の手に依ったが、従来のように、台風ごとに屋根銅板が吹き飛ばされるような心配はなくなった。"
      },
      {
        title: "昭和五十七年県重要文化財指定",
        content: "昭和五十六年にわが滝沢部落にある国重文の旧会津藩滝沢本陣横山家住宅（通称御本陣。昭和四十六年〈1971〉指定。）が解体修理を受け、\nその完成後、文化庁文部技官がさざえ堂を訪れ視察されたが、特に沙汰はなかった。\n\n昭和五十七年（1982）一月には、県重要文化財指定申請書を提出した。\nその添付書類の殆どは小林文次博士の作成された図面及び論文であった。\n\n同年三月三十日、県重要文化財としての正式指定書が交付された。"
      },
      {
        title: "平成六年擬宝殊落下事故",
        content: "平成六年（1994）二月二十二日にさざえ堂擬宝珠（ぎぼし）石の落下事故があった。当日は前日から暴風雪であった。\n午後五時頃一大突風により、さざえ堂南側台上にある弔霊義会二階建て展望休憩所のトタン屋根南半分（約六坪）が剥落した。それが連結したまま飛来してさざえ堂頂上部に覆い被さり、風圧を受け、擬宝珠石約250kgが脱落、大屋根に二回弾んで向拝前方に大音響とともに落下した。トタン屋根に覆われたまま50cmの積雪下に沈んだため当日は判らず、翌朝頂上を眺めて脱落を知った。屋根には落下点に径約30cmの穴が空き、次の衝突点には60cm平方の陥没を生じた。\n運良く堂内に貫通を免れ大被害を受けなかったことは不幸中の幸いであったが、先年の屋根修理に際して垂木の倍加補強が有効であったと思われる。\n\nこれが復旧工事については種々検討したが、先ず屋根を修理した後、辛うじて小型のクレーン車を石鳥居（旧参道中間）の下を潜り抜け推進できたので、江川組の手に依り吊上げ復旧作業が完成し、一同胸を撫で下ろした。"
      },
      {
        title: "文化庁正式調査",
        content: "平成六年十一月、さざえ堂の国重要文化財指定を前提に文化庁の調査が行われることになり、三日間実施された。調査官は女性若手の栗林久美子文部技官であった。\n\n初日十一月十六日は、午後から調査官が県及び市の文化課員立ち会いの上、取り敢えず一巡したが、私の案内説明により天井裏を上り擬宝珠の直下の小窓まで、また床下の土台石まで積極的に見分された。県、市の職員も随行が大儀のようであった。\n第二日は、昭和五十年修理担当渡部丑吉老大工や屋根除雪担当玉川久光（たまがわひさみつ）林業職を呼び寄せ説明を受け、特に安全ロープを身につけ、ブーツ履きで玉川氏と一緒に頂上小窓から急勾配の大屋根上に出て修理箇所を実見されたことには驚嘆した。私は勿論、県、市の職員もいささか疲労気味でただ見守るだけのうちに、女性技官の毅然果敢な職責遂行には流石と敬服の他なかった。\nかくして精密な計測調査の後、帰京された。"
      },
      {
        title: "平成七年国重要文化財指定とさざえ堂周辺の整備",
        content: "平成七年（1995）五月十九日、国重要文化財指定が内定したことが新聞報道され、六月二十七日付にて公式指定、官報に掲載された。\n与謝野文部大臣の正式の重要文化財指定書は、平成八年七月十三日、県文化課を通じて送付せられ受領した。この報とともに、親族各位から早速に祝意と祝金が寄せられた。\nたまたま平成五年から七年初めにかけて、膨大な寄附を受けて白虎隊士墓前及び参道石垣大修理を完成した飯盛山白虎隊霊域整備委員会（会長は弔霊義会理事長、筆者は副会長の一人）の工事に対応して、私もさざえ堂周辺環境整備工事を計画していたので、この基金を有り難く戴きこれに充てた。\nすなわち、本堂境内地の拡張と、飯盛山本（旧）参道上弔霊義会用地との境にある七段の石段を廃し、安全な坂道への改良工事などを施工することができたことは幸せであった。"
      },
      {
        title: "終りに",
        content: "本堂は畏くも\n大正天皇　　　明治四十一年九月十日\n昭和天皇　　　大正十三年八月二十日\n今上天皇陛下　昭和四十三年八月二日\nそれぞれ皇太子に在わしますとき、三代に亘り親しく御登臨の栄に浴したのである。\n\n今回、国重要文化財指定を受けたことは、飯盛家一族の名誉であり、その責任の重さに身が引き締まる思いである。\n今後の保存、整備、運営については、全力を尽くして献身し、国はじめ県、市御当局竝びに地元の方々の御指導御支援をいただき、その御期待に背くことのないよう覚悟している所である。\n\n平成八年八月十四日"
      }
    ],
    en: [
      {
        title: "Sazaedo and the Iimori Family",
        content: "By Masanichi Iimori, head of the Iimori main family"
      },
      {
        title: "The Iimori Family and Shosoji Temple on Mt. Iimori",
        content: "As a child I was often told by my uncles and aunts,\n“When this Sazaedo turns two hundred years old, it will surely become a National Treasure.”\nThat remark stayed with me. Then in June 1995—the two-hundredth year since its construction in 1796 (Kansei 8)—it was designated a National Important Cultural Property.\nIt remains the greatest joy of my life.\n\nThe present Iimori residence is the former Shosoji Temple on Mt. Iimori, said to be about fifty years older than Sazaedo itself.\nFrom successive domain lords, Shosoji received the sacred grounds of Mt. Iimori as betto (custodian priest) of Munakata Shrine (now Itsukushima Shrine), and protected the precinct through the syncretism of Shinto and Buddhism.\nThe last chief priest of Shosoji was my great-grandfather, the monk Sojun, who later took the name Masataka Iimori.\n\nMy grandfather Masanobu Sato—second son of the former domain physician Seiryu Sato of Minato-machi Oaza Hara, who served as a lower-ranking samurai in the Boshin War and was wounded on the Shirakawa front—together with his wife Kin (daughter of Shin Watanabe of Takizawa Aza Sakashita and niece of Masataka) was adopted by Masataka after the war.\nUnder the early Meiji separation of Shinto and Buddhism, and because the temple had no parishioners, it was dissolved and the family adopted Shinto; Masanobu became the first chief priest (guji) of Itsukushima Shrine.\n\nThe Buddhist hall became a Shinto sanctuary. The principal image of Amida Buddha, the thirty-three Kannon of Sazaedo, the large bronze Buddha (about 4.8 m) in the garden, and other objects were moved to other temples.\nTitle to the Mt. Iimori holdings had to be purchased from the new government with land certificates; registration required a great sum of money.\nRaising those funds reduced the family to extreme poverty, yet Entsu Sanso-do (commonly called Sazaedo) and Ugajin-do were kept as buildings attached to the main house, and the temple grounds were held and managed as residential land.\nItsukushima Shrine was granted the rank of a rural shrine (gosha), and its precinct came under the village office.\n\nAfter World War II, the shrine has been cared for under the Association of Shinto Shrines by the local parish representatives of the Takizawa community."
      },
      {
        title: "After the Boshin War: The Iimori Family and Mt. Iimori",
        content: "To support the household, my grandfather Masanobu temporarily worked alone as a clerk at the Numajiri sulfur mine. He was there at the time of the great eruption of Mt. Bandai in 1888 (Meiji 21), but escaped with his life and returned home.\nMy grandmother Kin ran a tea shop beside Sazaedo—the origin of today’s Iimori Honten—while the family farmed and raised livestock, in circumstances not unlike the rebuilding of life after World War II.\nAs pilgrims to Mt. Iimori gradually increased from beyond Aizu as well, the family established a livelihood centered on managing the shrine and hall and running the shop.\n\nIn that period, Masanobu’s eldest son Masatoshi took a post at the county office; the second son Masamitsu stayed home to farm and raise cattle and horses; the third son Masanari set his sights on becoming an army officer; and the fourth son Masaakira aspired to be a mining engineer.\n\nSince the Boshin War, few had paid attention to Sazaedo. Roof repairs could not keep up, and the building is said to have fallen into such ruin that it was likened to a den of foxes and badgers.\n\nAs an aside: when the graves of the Byakkotai on Mt. Iimori were moved in 1871 (Meiji 4) from their temporary burial at Myokokuji to the place of their self-sacrifice on Mt. Iimori, my grandfather Masanobu donated about two tan of land to Lord Matsudaira.\nWhen the site was enlarged in 1928 (Showa 3), my great-uncle of the previous generation, Masatoshi, donated a further two tan or so.\nIn both cases the Iimori family paid the land tax until the end of World War II; afterward, for reasons including the property tax, the land was transferred to the Chorei-gikai foundation (a corporation dedicated to memorial rites for the war dead)."
      },
      {
        title: "The 1890 Major Restoration of Sazaedo",
        content: "In 1890 (Meiji 23), local Aizu citizens led by Mr. Jisaku Tomita raised contributions widely and reinterred the Byakkotai from a collective grave into individual graves for each of the nineteen who died by their own hand.\nAt the same time, the ruined Sazaedo underwent major repairs and was rescued from its desperate condition.\n\nWith the Kannon images already gone from the hall, memorial statues of the nineteen Byakkotai—carved by former domain retainers and sculptors Chishin Ohashi and Jihachi Tanaka—were enshrined inside, so that visitors could walk the circuit of the hall in worship.\nBy 1904 (Meiji 37), however, to remove the drawback that only those who entered Sazaedo could pay their respects, the statues were moved and enshrined together in the adjacent Ugajin-do (a roughly two-ken-square hall beside Itsukushima Shrine dedicated to the deities of the five grains; built in the Kanbun era, 1661–1677).\nIn their place, pictorial panels of the *Kochō Nijūshikō* (“Twenty-four Filial Exemplars of the Imperial Court”)—a moral textbook for Aizu domain youth compiled by order of the eighth lord, Katataka—were hung in Sazaedo, where they remain to this day."
      },
      {
        title: "Taisho Era and Early Showa",
        content: "In 1915 (Taisho 4), the roof was rethatched (re-roofed).\nAfter my grandfather Masanobu died in Taisho 7, his eldest son Masatoshi succeeded him, but died in Showa 4 while serving as head of the local Ikki village.\nSuccession then passed to the third son, my father Masanari.\nAfter retiring as a lieutenant colonel in the army and serving ten years in the Osaka city government, Masanari returned home in 1931 (Showa 6) to take charge of the family work.\nAt that time the main house removed the L-shaped *magariya* wing that had stood since the Shosoji era—done to reduce the recurring illness (including tuberculosis) associated with the old arrangement—and rebuilt it into the form it has today.\n\nIn Showa 7, copper sheets were laid over Sazaedo’s traditional wood-shingle (*kokera*) roof to improve durability and renew its appearance."
      },
      {
        title: "After the Greater East Asia War (Post–World War II)",
        content: "In 1953 (Showa 28), the hall—by then heavily out of plumb after long years—was righted under the direction of local master carpenter Sakushiro Kaneda.\nWith reinforcing members, metal fasteners, and the like, the lean was largely corrected, and the building withstood the 1964 Niigata earthquake (intensity 4–5 in the Aizu area) without serious harm."
      },
      {
        title: "The 1965 Academic Survey",
        content: "Sazaedo gained international recognition through the measured architectural survey conducted in 1965 (Showa 40) by the late Dr. Bunji Kobayashi, Professor in the College of Science and Technology at Nihon University.\nThe survey began when Dr. Hitoshi Sato—then a technical official of the Ministry of Education, later Professor in the College of Engineering at Nihon University—brought Aizu Sazaedo to Professor Kobayashi’s attention.\nFascinated by the double-helix ramp structure, Professor Kobayashi carried out measured surveys, extended his research to other sazaedo in Japan and to spiral architecture worldwide, and presented his findings to academic societies.\nHe judged Aizu Sazaedo to be\n“the world’s only wooden building with a double-helix ramp,”\nand “not imitation but a work of genius.”\n\nThe survey was first proposed to the city authorities, but because of budget constraints our family took the initiative and invited the team. During the summer recess that year, the professor, laboratory alumni—including Tokio Maruyama, then a technical officer in the Buildings Division of the Agency for Cultural Affairs—and four or five students stayed at our home for twenty days, sharing meals and lodging while dedicating themselves to the work.\nI was away on active Self-Defense Force duty at the time; my wife, while running the main shop, had our two daughters (then in junior high school) help and managed all meals and accommodations.\nEven now she says she cannot forget how the professor and students enjoyed her home cooking.\n\nThe following year, 1966 (Showa 41), the major reconstruction of Aizu Tsuruga Castle was completed, and the new wing of Iimori Honten (observation floor, about 75 tsubo) was also finished."
      },
      {
        title: "Dr. Kobayashi’s Theory and Evaluation",
        content: "In his reasoning, Dr. Kobayashi wrote that it is hard to believe the double-helix idea at Sazaedo sprang fully formed from the Japanese Buddhist-hall tradition alone as something wholly alien.\nAmong Western books imported via the Netherlands after the 1721 (Kyoho 5) lifting of the ban on foreign books, he noted an original drawing of a double-helix stair in the sketchbook of Satake Shozan, lord of the Akita domain and a painter.\nThat drawing was a copy from a London publication by Joseph Moxon (1627–1700); through such channels the motif was known in some circles, and it reaches back as far as Leonardo da Vinci. Any direct link between these examples and Sazaedo remains uncertain.\nYet whereas the Western cases were mere passageways, Aizu Sazaedo places Kannon images at the center and, rather like Wright’s Guggenheim Museum, should be seen not as simple imitation but as an act of genius.\n\nAccording to a tradition handed down to us from my great-uncle of the previous generation, Masatoshi, and my father Masanari, the designer, the monk Ikudo, was studying sazaedo then found in Edo and elsewhere when, one night, he dreamed of a double twisted paper cord (*nijū-koyori*) and exclaimed “This is it”—and so conceived the structure.\nEven in my elementary-school years in the early Showa period, making *koyori* was taught in craft class, including double and multi-strand cords; so the idea does not seem unnatural to me.\n\nIt is deeply regrettable that the professor fell ill and died early, at the age of sixty-five, in 1983 (Showa 58)."
      },
      {
        title: "Major Roof Repairs in the 1970s",
        content: "In 1970 (Showa 45), after eighteen years in the Self-Defense Forces, I reached mandatory retirement age, returned home, and took up the family work again.\n\nOver three years beginning in Showa 47, we carried out a thorough repair of the main roof, the eaves roofs, and the *kohai* (porch / entrance canopy) roof:\nreplacing, adding, and reinforcing rafters (*taruki*); renewing the sheathing boards; and fully re-covering with copper, among other work.\nCarpenter Ushikichi Watanabe of Minato-machi Hezawa and roofer Morio Watanabe of Hanaharu-machi did the work; we no longer had to fear copper roofing being torn off in every typhoon as before."
      },
      {
        title: "1982: Designated a Prefectural Important Cultural Property",
        content: "In Showa 56, the former Takizawa Honjin Yokoyama family residence in our Takizawa community—a National Important Cultural Property (popularly “Gohonjin”; designated in 1971, Showa 46)—underwent dismantling and repair.\nAfter that work was finished, technical officials of the Agency for Cultural Affairs from the Ministry of Education visited and inspected Sazaedo, but no particular action followed.\n\nIn January 1982 (Showa 57), we submitted an application for designation as a Prefectural Important Cultural Property.\nMost of the accompanying documents were drawings and papers prepared by Dr. Bunji Kobayashi.\n\nOn March 30 of the same year, the official certificate of designation as a Prefectural Important Cultural Property was issued."
      },
      {
        title: "1994: Finial (*Giboshi*) Stone Fall Accident",
        content: "On 22 February 1994 (Heisei 6), a stone *giboshi* finial fell from Sazaedo. A blizzard had been blowing since the previous day.\nAround 5 p.m., a sudden violent gust tore off the southern half (about six tsubo) of the tin roof of the two-story observation rest house of the Chorei-gikai on the terrace south of Sazaedo. Still in one piece, the roofing flew up and draped over the summit of Sazaedo; under the wind pressure the *giboshi* stone—about 250 kg—came free, bounced twice on the main roof, and crashed with a great noise in front of the *kohai* (entrance porch). Covered by the tin roof and buried under 50 cm of snow, the loss was not noticed that day; only the next morning, looking at the summit, did we see that the finial was gone. At the first impact point the roof had a hole about 30 cm across; at the second, a depression about 60 cm square.\nFortunately it did not punch through into the interior, and major damage was avoided—thanks in large part, we believe, to the doubled rafter reinforcement done in the earlier roof repairs.\n\nAfter considering various options for restoration, we first repaired the roof; then a small crane was just able to pass under the stone torii midway along the old approach and be brought forward. Egawa-gumi carried out the lifting and reset the finial, and everyone breathed a sigh of relief."
      },
      {
        title: "Official Survey by the Agency for Cultural Affairs",
        content: "In November 1994 (Heisei 6), the Agency for Cultural Affairs conducted a three-day survey of Sazaedo with a view to designation as a National Important Cultural Property. The investigator was Kumiko Kuribayashi, a young female technical official of the Ministry of Education.\n\nOn the first day, November 16, from the afternoon she made an initial circuit with prefectural and city cultural-affairs staff present. Guided by my explanations, she went up into the ceiling space as far as the small window directly under the *giboshi*, and down to the foundation stones under the floor, examining everything with energy. The prefectural and city staff seemed to find keeping up with her rather taxing.\nOn the second day she summoned master carpenter Ushikichi Watanabe—who had handled the Showa 50s roof repairs—and Hisamitsu Tamagawa, the forestry worker in charge of clearing snow from the roof, and heard their accounts. What astonished us most was that she put on a safety rope and boots and, with Mr. Tamagawa, climbed out from the summit window onto the steep main roof to inspect the repaired places herself. While I, and the prefectural and city staff, stood watching somewhat worn out, we could only admire the firm, courageous way this official carried out her duty.\nAfter completing precise measured surveys, she returned to Tokyo."
      },
      {
        title: "1995: National Important Cultural Property Designation and Improvements around Sazaedo",
        content: "On 19 May 1995 (Heisei 7), the press reported that designation as a National Important Cultural Property had been decided in principle; formal designation followed on 27 June and was published in the official gazette.\nThe official certificate of designation from Education Minister Yosano reached us via the prefectural cultural-affairs division on 13 July 1996 (Heisei 8). With that news, relatives promptly sent congratulations and gift money.\nBy chance, from Heisei 5 through early Heisei 7, the Mt. Iimori Byakkotai Sacred Precinct Improvement Committee—whose chair was the director of the Chorei-gikai, and of which I was one of the vice-chairs—had completed major repairs to the area before the Byakkotai graves and the approach stone walls with large contributions. In parallel I had been planning environmental works around Sazaedo, and we gratefully applied these funds to that purpose.\nWe were able to enlarge the precinct of the main hall, remove the seven stone steps at the boundary with Chorei-gikai land on the main (old) approach of Mt. Iimori, and replace them with a safer sloping path, among other improvements—for which I remain grateful."
      },
      {
        title: "Conclusion",
        content: "This hall was honored by imperial visits when they were Crown Princes, spanning three generations:\n\n- Emperor Taisho — 10 September 1908 (Meiji 41)\n- Emperor Showa — 20 August 1924 (Taisho 13)\n- His Majesty the Emperor (then Crown Prince) — 2 August 1968 (Showa 43)\n\nReceiving designation as a National Important Cultural Property is an honor for the entire Iimori family, and I feel keenly the weight of the responsibility it brings.\nAs for preservation, improvement, and operation going forward, I am resolved to devote every effort, to receive the guidance and support of national, prefectural, and municipal authorities as well as of the local community, and not to fall short of their expectations.\n\n14 August 1996 (Heisei 8)"
      }
    ]
  };

  // Merge the first two sections (1st + 2nd) into one, for both JA and EN
  const getProcessedSections = (lang: "ja" | "en") => {
    const arr = sections[lang];
    if (!arr || arr.length < 2) return arr;
    const merged = {
      title: arr[0].title,
      content: `${arr[0].content}\n\n${arr[1].content}`,
    };
    return [merged, ...arr.slice(2)];
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <Header language={language} setLanguage={setLanguage} content={content[language]} />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl mb-8 font-serif text-left">
            {language === "ja" ? "さざえ堂と飯盛家" : "Sazaedo and the Iimori Family"}
          </h1>
          <div className="w-full max-w-5xl mx-auto">
            {(() => {
              const processed = getProcessedSections(language);
              return (
                <Carousel className="w-full">
                  <CarouselContent>
                    {processed.map((section, index) => (
                      <CarouselItem key={index} className="md:basis-full">
                        <Card className="bg-white h-full">
                          <CardContent className="p-6">
                            <h2 className={`text-2xl mb-4 ${language === "ja" ? "font-mincho" : "font-playfair"}`}>
                              {section.title}
                            </h2>
                            <div className={`prose max-w-none whitespace-pre-line text-base leading-relaxed ${language === "ja" ? "font-yugothic" : "font-noto"}`}>
                              {section.content}
                            </div>
                            <div className="mt-4 text-sm text-gray-500 text-center">
                              {index + 1} / {processed.length}
                            </div>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <CarouselPrevious className="relative left-0 right-0 translate-x-0" />
                    <CarouselNext className="relative left-0 right-0 translate-x-0" />
                  </div>
                </Carousel>
              );
            })()}
          </div>
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default SazaedoIimori;
