# 一次資料の一覧

問題の根拠として取得・照合した資料 630 件（取得日 2026-11-24〜）。本文のテキストはリポジトリに含めず、作業環境のキャッシュで引用を機械照合した。「引用数」は verified の問題がその資料を根拠に挙げている数。

版の付け替え（2026-12-06）: 厚生労働省の令和8年度診療報酬改定の通知2件を「1202訂正後」の版に替えた。保医発0305第7号（基本診療料の施設基準等及びその届出に関する手続きの取扱いについて）は 001757361 から 001776040 へ、保医発0305第6号 別添1（医科診療報酬点数表に関する事項）は 001757385 から 001776038 へ。それまで引いていた「1007訂正後」の版が 404 になり、厚生労働省の「令和８年度診療報酬改定について」のページが両通知の現行の版として「1202訂正後」を掲げているためである。12月2日の訂正は、これらの問が引いている箇所に触れていない。付け替えた後、`tools/fetch-sources.mjs` で新しい版の本文を取り直し、verified の39問が引く83件の引用がすべて同じ文で見つかることを確かめた。問題の文・正解・解説は変えていない。各問の基準時点は、「10月7日訂正反映」のように版まで書いていた19問だけを「12月2日訂正反映」に改めた。

## 日本病院会（通信教育・認定試験）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `jha:boshu101` | [診療情報管理士通信教育 募集要項（101期）](https://jha-e.jp/front/data/apply101.pdf) | 日本病院会 | unknown | 0 |
| `jha:boshu110` | [診療情報管理士通信教育 第110期生 募集要項・案内（2027年1月開講）](https://jha-e.jp/front/data/HIM110e.pdf) | 日本病院会 | 2026.11 | 0 |
| `jha:faq_nintei` | [FAQ【受験資格を有し、これから認定試験を受験される方向け】](https://jha-e.jp/front-pages/view/98) | 日本病院会 | 2026.3 | 0 |
| `jha:faq_nyuko` | [FAQ【入講を検討されている方向け】](https://jha-e.jp/front-pages/view/99) | 日本病院会 | unknown | 0 |
| `jha:nintei20` | [第20回『診療情報管理士』認定試験実施要項](https://jha-e.jp/front-pages/download/112029/20th_him2026-0701.pdf) | 日本病院会 | 2026-07-01 | 0 |
| `jha:nintei20_info` | [第20回診療情報管理士認定試験 Web申し込みから認定までの流れ](https://jha-e.jp/front-pages/download/112031/20260901_info.pdf) | 日本病院会 | 2026.9.1 | 0 |
| `jha:pamph3` | [日本病院会 3コース案内パンフレット（2026年4月）](https://jha-e.jp/front/data/3course_pamphlet_202604.pdf) | 日本病院会 | 2026-04 | 0 |
| `jha:sample_stats` | [指定大学・専門学校のご担当者様向けページ（専門課程第6章 医療統計Ⅰ サンプルデータ）](https://jha-e.jp/front-pages/view/119) | 日本病院会 | unknown | 0 |

## 法令（e-Gov法令検索）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `law:医療法` | [医療法](https://laws.e-gov.go.jp/law/323AC0000000205) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 102 |
| `law:医療法施行規則` | [医療法施行規則](https://laws.e-gov.go.jp/law/323M40000100050) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 90 |
| `law:健康保険法` | [健康保険法](https://laws.e-gov.go.jp/law/211AC0000000070) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 73 |
| `law:介護保険法` | [介護保険法](https://laws.e-gov.go.jp/law/409AC0000000123) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 37 |
| `law:医師法` | [医師法](https://laws.e-gov.go.jp/law/323AC0000000201) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 37 |
| `law:保険医療機関及び保険医療養担当規則` | [保険医療機関及び保険医療養担当規則](https://laws.e-gov.go.jp/law/332M50000100015) | e-Gov法令検索（デジタル庁） | 2026-06-01 | 34 |
| `law:個人情報の保護に関する法律` | [個人情報の保護に関する法律](https://laws.e-gov.go.jp/law/415AC0000000057) | e-Gov法令検索（デジタル庁） | 2026-11-02 | 31 |
| `law:高齢者の医療の確保に関する法律` | [高齢者の医療の確保に関する法律](https://laws.e-gov.go.jp/law/357AC0000000080) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 29 |
| `law:がん登録等の推進に関する法律` | [がん登録等の推進に関する法律](https://laws.e-gov.go.jp/law/425AC0100000111) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 22 |
| `law:保健師助産師看護師法` | [保健師助産師看護師法](https://laws.e-gov.go.jp/law/323AC0000000203) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 20 |
| `law:労働基準法` | [労働基準法](https://laws.e-gov.go.jp/law/322AC0000000049) | e-Gov法令検索（デジタル庁） | 2026-07-17 | 18 |
| `law:感染症の予防及び感染症の患者に対する医療に関する法律` | [感染症の予防及び感染症の患者に対する医療に関する法律](https://laws.e-gov.go.jp/law/410AC0000000114) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 16 |
| `law:国民健康保険法` | [国民健康保険法](https://laws.e-gov.go.jp/law/333AC0000000192) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 13 |
| `law:労働者災害補償保険法` | [労働者災害補償保険法](https://laws.e-gov.go.jp/law/322AC0000000050) | e-Gov法令検索（デジタル庁） | 2026-07-17 | 10 |
| `law:生活保護法` | [生活保護法](https://laws.e-gov.go.jp/law/325AC0000000144) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 10 |
| `law:診療放射線技師法` | [診療放射線技師法](https://laws.e-gov.go.jp/law/326AC0100000226) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 10 |
| `law:薬剤師法` | [薬剤師法](https://laws.e-gov.go.jp/law/335AC0000000146) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 9 |
| `law:刑法` | [刑法](https://laws.e-gov.go.jp/law/140AC0000000045) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 8 |
| `law:医師法施行規則` | [医師法施行規則](https://laws.e-gov.go.jp/law/323M40000100047) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 8 |
| `law:医薬品、医療機器等の品質、有効性及び安全性の確保等に関する法律` | [医薬品、医療機器等の品質、有効性及び安全性の確保等に関する法律](https://laws.e-gov.go.jp/law/335AC0000000145) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 8 |
| `law:救急救命士法` | [救急救命士法](https://laws.e-gov.go.jp/law/403AC0000000036) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 8 |
| `law:統計法` | [統計法](https://laws.e-gov.go.jp/law/419AC0000000053) | e-Gov法令検索（デジタル庁） | 2026-06-24 | 8 |
| `law:地域における医療及び介護の総合的な確保の促進に関する法律` | [地域における医療及び介護の総合的な確保の促進に関する法律](https://laws.e-gov.go.jp/law/401AC0000000064) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 6 |
| `law:戸籍法` | [戸籍法](https://laws.e-gov.go.jp/law/322AC0000000224) | e-Gov法令検索（デジタル庁） | 2026-09-03 | 6 |
| `law:歯科医師法` | [歯科医師法](https://laws.e-gov.go.jp/law/323AC0000000202) | e-Gov法令検索（デジタル庁） | 2026-05-21 | 5 |
| `law:理学療法士及び作業療法士法` | [理学療法士及び作業療法士法](https://laws.e-gov.go.jp/law/340AC0000000137) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 5 |
| `law:医療法施行令` | [医療法施行令](https://laws.e-gov.go.jp/law/323CO0000000326) | e-Gov法令検索（デジタル庁） | 2026-06-01 | 4 |
| `law:介護保険法施行令` | [介護保険法施行令](https://laws.e-gov.go.jp/law/410CO0000000412) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 3 |
| `law:医療情報基盤・診療報酬審査支払機構法` | [医療情報基盤・診療報酬審査支払機構法](https://laws.e-gov.go.jp/law/323AC0000000129) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 3 |
| `law:精神保健及び精神障害者福祉に関する法律` | [精神保健及び精神障害者福祉に関する法律](https://laws.e-gov.go.jp/law/325AC0100000123) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 3 |
| `law:薬剤師法施行規則` | [薬剤師法施行規則](https://laws.e-gov.go.jp/law/336M50000100005) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 3 |
| `law:電子署名及び認証業務に関する法律` | [電子署名及び認証業務に関する法律](https://laws.e-gov.go.jp/law/412AC0000000102) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 3 |
| `law:医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する法律` | [医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する法律](https://laws.e-gov.go.jp/law/429AC0000000028) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 2 |
| `law:昭和二十一年厚生省令第四十二号（死産の届出に関する規程）` | [昭和二十一年厚生省令第四十二号（死産の届出に関する規程）](https://laws.e-gov.go.jp/law/321M30000100042) | e-Gov法令検索（デジタル庁） | 2021-09-01 | 2 |
| `law:母子保健法` | [母子保健法](https://laws.e-gov.go.jp/law/340AC0000000141) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 2 |
| `law:民間事業者等が行う書面の保存等における情報通信の技術の利用に関する法律` | [民間事業者等が行う書面の保存等における情報通信の技術の利用に関する法律](https://laws.e-gov.go.jp/law/416AC0000000149) | e-Gov法令検索（デジタル庁） | 2026-11-02 | 2 |
| `law:社会保障制度改革推進法` | [社会保障制度改革推進法](https://laws.e-gov.go.jp/law/424AC1000000064) | e-Gov法令検索（デジタル庁） | 2012-08-22 | 2 |
| `law:臨床検査技師等に関する法律` | [臨床検査技師等に関する法律](https://laws.e-gov.go.jp/law/333AC1000000076) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 2 |
| `law:歯科医師法施行規則` | [歯科医師法施行規則](https://laws.e-gov.go.jp/law/323M40000100048) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 1 |
| `law:障害者の日常生活及び社会生活を総合的に支援するための法律` | [障害者の日常生活及び社会生活を総合的に支援するための法律](https://laws.e-gov.go.jp/law/417AC0000000123) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 1 |
| `law:予防接種法` | [予防接種法](https://laws.e-gov.go.jp/law/323AC0000000068) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 0 |
| `law:健康増進法` | [健康増進法](https://laws.e-gov.go.jp/law/414AC0000000103) | e-Gov法令検索（デジタル庁） | 2025-12-12 | 0 |
| `law:児童福祉法` | [児童福祉法](https://laws.e-gov.go.jp/law/322AC0000000164) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 0 |
| `law:医療情報基盤・診療報酬審査支払機構法施行令` | [医療情報基盤・診療報酬審査支払機構法施行令](https://laws.e-gov.go.jp/law/411CO0000000395) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 0 |
| `law:厚生労働省の所管する法令の規定に基づく民間事業者等が行う書面の保存等における情報通信の技術の利用に関する省令` | [厚生労働省の所管する法令の規定に基づく民間事業者等が行う書面の保存等における情報通信の技術の利用に関する省令](https://laws.e-gov.go.jp/law/417M60000100044) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 0 |
| `law:地域保健法` | [地域保健法](https://laws.e-gov.go.jp/law/322AC0000000101) | e-Gov法令検索（デジタル庁） | 2025-04-01 | 0 |
| `law:地域保健法施行規則` | [地域保健法施行規則](https://laws.e-gov.go.jp/law/328M50000100055) | e-Gov法令検索（デジタル庁） | 2025-04-01 | 0 |
| `law:持続可能な社会保障制度の確立を図るための改革の推進に関する法律` | [持続可能な社会保障制度の確立を図るための改革の推進に関する法律](https://laws.e-gov.go.jp/law/425AC0000000112) | e-Gov法令検索（デジタル庁） | 2021-09-01 | 0 |
| `law:死体解剖保存法` | [死体解剖保存法](https://laws.e-gov.go.jp/law/324AC0000000204) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 0 |
| `law:死因究明等推進基本法` | [死因究明等推進基本法](https://laws.e-gov.go.jp/law/501AC0100000033) | e-Gov法令検索（デジタル庁） | 2020-04-01 | 0 |
| `law:臓器の移植に関する法律` | [臓器の移植に関する法律](https://laws.e-gov.go.jp/law/409AC1000000104) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 0 |
| `law:難病の患者に対する医療等に関する法律` | [難病の患者に対する医療等に関する法律](https://laws.e-gov.go.jp/law/426AC0000000050) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 0 |

## ICD-10（2013年版）準拠の分類資料（厚生労働省）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `icd:instruction` | [疾病，傷害及び死因の統計分類提要 ICD-10（2013年版）準拠 第2巻 インストラクションマニュアル（総論）](https://www.mhlw.go.jp/toukei/sippei/dl/instruction_all.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 315 |
| `icd:naiyou02` | [ICD-10（2013年版）準拠 内容例示表 第2章 新生物＜腫瘍＞（C00-D48）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou02.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 62 |
| `icd:naiyou09` | [ICD-10（2013年版）準拠 内容例示表 第9章 循環器系の疾患（I00-I99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou09.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 53 |
| `icd:naiyou04` | [ICD-10（2013年版）準拠 内容例示表 第4章 内分泌，栄養及び代謝疾患（E00-E90）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou04.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 43 |
| `icd:naiyou21` | [ICD-10（2013年版）準拠 内容例示表 第21章 健康状態に影響を及ぼす要因及び保健サービスの利用（Z00-Z99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou21.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 41 |
| `icd:naiyou20` | [ICD-10（2013年版）準拠 内容例示表 第20章 傷病及び死亡の外因（V01-Y98）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou20.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 40 |
| `icd:naiyou19` | [ICD-10（2013年版）準拠 内容例示表 第19章 損傷，中毒及びその他の外因の影響（S00-T98）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou19.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 39 |
| `icd:naiyou11` | [ICD-10（2013年版）準拠 内容例示表 第11章 消化器系の疾患（K00-K93）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou11.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 37 |
| `icd:naiyou10` | [ICD-10（2013年版）準拠 内容例示表 第10章 呼吸器系の疾患（J00-J99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou10.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 35 |
| `icd:naiyou01` | [ICD-10（2013年版）準拠 内容例示表 第1章 感染症及び寄生虫症（A00-B99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou01.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 34 |
| `icd:naiyou16` | [ICD-10（2013年版）準拠 内容例示表 第16章 周産期に発生した病態（P00-P96）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou16.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 30 |
| `icd:naiyou15` | [ICD-10（2013年版）準拠 内容例示表 第15章 妊娠，分娩及び産じょく＜褥＞（O00-O99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou15.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 26 |
| `icd:naiyou03` | [ICD-10（2013年版）準拠 内容例示表 第3章 血液及び造血器の疾患並びに免疫機構の障害（D50-D89）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou03.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 25 |
| `icd:naiyou18` | [ICD-10（2013年版）準拠 内容例示表 第18章 症状，徴候及び異常臨床所見・異常検査所見で他に分類されないもの（R00-R99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou18.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 22 |
| `icd:naiyou17` | [ICD-10（2013年版）準拠 内容例示表 第17章 先天奇形，変形及び染色体異常（Q00-Q99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou17.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 21 |
| `icd:naiyou14` | [ICD-10（2013年版）準拠 内容例示表 第14章 腎尿路生殖器系の疾患（N00-N99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou14.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 20 |
| `icd:naiyou22` | [ICD-10（2013年版）準拠 内容例示表 第22章 特殊目的用コード（U00-U99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou22.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 20 |
| `icd:rikai` | [疾病、傷害及び死因の統計分類の正しい理解と普及に向けて（ICD-10（2013年版）準拠）](https://www.mhlw.go.jp/toukei/sippei/dl/ICD-10_2013_2802.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 20 |
| `icd:shiin2013` | [死因分類表（2013年版）準拠](https://www.mhlw.go.jp/toukei/sippei/dl/shiin2013.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 16 |
| `icd:naiyou07` | [ICD-10（2013年版）準拠 内容例示表 第7章 眼及び付属器の疾患（H00-H59）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou07.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 15 |
| `icd:kihon2013` | [基本分類表（2013年版）準拠](https://www.mhlw.go.jp/toukei/sippei/xls/kihon2013.xlsx) | 厚生労働省 | ICD-10（2013年版）準拠 | 13 |
| `icd:naiyou13` | [ICD-10（2013年版）準拠 内容例示表 第13章 筋骨格系及び結合組織の疾患（M00-M99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou13.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 13 |
| `icd:shippei2013` | [疾病分類表（2013年版）準拠](https://www.mhlw.go.jp/toukei/sippei/dl/shippei2013.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 13 |
| `icd:naiyou06` | [ICD-10（2013年版）準拠 内容例示表 第6章 神経系の疾患（G00-G99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou06.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 10 |
| `icd:naiyou05` | [ICD-10（2013年版）準拠 内容例示表 第5章 精神及び行動の障害（F00-F99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou05.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 8 |
| `icd:naiyou12` | [ICD-10（2013年版）準拠 内容例示表 第12章 皮膚及び皮下組織の疾患（L00-L99）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou12.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 6 |
| `icd:abc_r07` | [ICDのABC 令和7年度版](https://www.mhlw.go.jp/toukei/sippei/dl/icdabc_r07.pdf) | 厚生労働省 | 令和7年2月20日発行 | 2 |
| `icd:naiyou08` | [ICD-10（2013年版）準拠 内容例示表 第8章 耳及び乳様突起の疾患（H60-H95）](https://www.mhlw.go.jp/toukei/sippei/dl/naiyou08.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 2 |
| `icd:eikyo2013` | [ICD-10（2013年版）適用による死亡統計への影響](https://www.mhlw.go.jp/toukei/list/dl/icd_2013_eikyo.pdf) | 厚生労働省 | ICD-10（2013年版）準拠 | 0 |
| `icd:goriyou` | [疾病、傷害及び死因の統計分類（統計の利用ページ）](https://www.mhlw.go.jp/stf/toukei/goriyou/sippei.html) | 厚生労働省 | unknown | 0 |
| `icd:icd9cmp` | [ICD-10とICD-9の比較](https://www.mhlw.go.jp/toukei/sippei/icd.html) | 厚生労働省 | unknown | 0 |
| `icd:sippei_page` | [疾病、傷害及び死因の統計分類（厚生労働省 統計分類ページ）](https://www.mhlw.go.jp/toukei/sippei/) | 厚生労働省 | unknown | 0 |

## ICD・統計基準の背景資料

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `icdbg:mhlw-icf-ja-2002` | [「国際生活機能分類－国際障害分類改訂版－」（日本語版）の厚生労働省ホームページ掲載について](https://www.mhlw.go.jp/houdou/2002/08/h0805-1.html) | 厚生労働省 社会・援護局障害保健福祉部企画課 | 2002-08-05 | 18 |
| `icdbg:soumu-kokuji-r08-11` | [統計法第28条の規定に基づき、疾病、傷害及び死因に関する分類を定める件（令和8年総務省告示第11号）](https://www.soumu.go.jp/main_content/001051239.pdf) | 総務省 | 2026-01-19告示、2027-01-01施行 | 16 |
| `icdbg:mhlw-icd11-reference-guide-ja` | [ICD-11 死亡及び疾病統計のための国際疾病分類 第11回改訂版 レファレンスガイド（日本語訳）](https://www.mhlw.go.jp/content/10700000/001637950.pdf) | 厚生労働省 政策統括官（統計・情報システム管理、労使関係担当）（原著：WHO） | 2026-06-02（表紙。原文は2023年公表のICD-11 Reference Guide） | 10 |
| `icdbg:soumu-kokuji-h27-35` | [統計法第28条の規定に基づき、疾病、傷害及び死因に関する分類を定める件（平成27年総務省告示第35号。最終改正 令和6年総務省告示第164号）](https://www.soumu.go.jp/main_content/000946283.pdf) | 総務省 | 2015-02-13告示、2016-01-01施行（最終改正 2024-05-15） | 5 |
| `icdbg:mhlw-icd11-stat-classification` | [ICD-11準拠の統計分類とは](https://www.mhlw.go.jp/content/10700000/001638023.pdf) | 厚生労働省 | unknown | 3 |
| `icdbg:soumu-statistical-standards` | [統計基準等](https://www.soumu.go.jp/toukei_toukatsu/index/seido/kijun.htm) | 総務省 | 令和8年1月追記（ICD-11準拠の告示） | 3 |
| `icdbg:whofic-japan-about` | [WHO-FICについて](http://who-fic-japan.mhlw.go.jp/about03.html) | 日本WHO国際統計分類協力センター（厚生労働省 国際分類情報管理室） | unknown | 3 |
| `icdbg:mhlw-icd-bukai7-material1` | [第6回ICD部会以降のICD-10の動向について（第7回社会保障審議会統計分科会疾病、傷害及び死因分類部会 資料1）](https://www.mhlw.go.jp/content/10701000/001437696.pdf) | 厚生労働省 | unknown（本文に2018年6月22日の統計分科会報告の記載） | 2 |
| `icdbg:mhlw-toshin-r071211` | [「疾病及び関連保健問題の国際統計分類」第11回改訂分類（ICD-11）の「疾病、傷害及び死因の統計分類」への適用に係る基本分類表の一部改正について（答申）](https://www.mhlw.go.jp/content/10700000/001640310.pdf) | 厚生労働省（社会保障審議会） | 2025-12-11（答申） | 2 |
| `icdbg:whofic-japan-centre` | [日本WHO国際統計分類協力センター センター概要](http://who-fic-japan.mhlw.go.jp/index.html) | 日本WHO国際統計分類協力センター（厚生労働省 国際分類情報管理室） | unknown（第4期 2023年9月〜2027年9月までを記載） | 2 |
| `icdbg:mhlw-icd11-overview` | [ICD-11の概要](https://www.mhlw.go.jp/content/10700000/001642765.pdf) | 厚生労働省 | unknown | 1 |
| `icdbg:mhlw-icf-common-language` | [ＩＣＦ（国際生活機能分類）－「生きることの全体像」についての「共通言語」－（第1回社会保障審議会統計分科会生活機能分類専門委員会 参考資料3）](https://www.mhlw.go.jp/stf/shingi/2r9852000002ksqi-att/2r9852000002kswh.pdf) | 厚生労働省（社会保障審議会統計分科会生活機能分類専門委員会資料。作成：国立長寿医療センター研究所 大川弥生） | 2006（第1回委員会参考資料。PDF作成2006-07-25） | 1 |
| `icdbg:mhlw-sippei-icd11` | [疾病、傷害及び死因の統計分類（ICD-11準拠）](https://www.mhlw.go.jp/stf/toukei/goriyou/sippei.html) | 厚生労働省（政策統括官付参事官付国際分類情報管理室） | unknown（頁に更新日なし。掲載物の最新=2026-06-02。令和8年総務省告示第11号、令和9年1月1日施行予定） | 1 |
| `icdbg:mhlw-sippei-icd10` | [「疾病、傷害及び死因の統計分類」（ICD-10準拠）](https://www.mhlw.go.jp/toukei/sippei/) | 厚生労働省（政策統括官付参事官付国際分類情報管理室） | unknown（平成27年総務省告示第35号・令和8年12月31日廃止予定と記載） | 0 |
| `icdbg:mhlw-toshin-r070623` | [「疾病及び関連保健問題の国際統計分類」第11回改訂分類（ICD-11）の「疾病、傷害及び死因の統計分類」への適用について（答申）](https://www.mhlw.go.jp/content/10700000/001640308.pdf) | 厚生労働省（社会保障審議会） | 2025-06-23（答申。統計分科会報告2025-06-20、部会報告2025-06-11） | 0 |

## WHO

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `who:icdo` | [International Classification of Diseases for Oncology, 3rd Edition (ICD-O-3)](https://www.who.int/standards/classifications/other-classifications/international-classification-of-diseases-for-oncology) | World Health Organization (WHO) | unknown（取得時点） | 2 |
| `who:icd11-fact-sheet-2026` | [ICD-11 Fact Sheet](https://cdn.who.int/media/docs/default-source/classification/icd/icd11/icd11_fact_sheet_2026.pdf?sfvrsn=fa9749d0_9&download=true) | World Health Organization (WHO) | 2026-05（Fact sheet · May 2026） | 1 |
| `who:wha72-15` | [WHA72.15 Eleventh revision of the International Classification of Diseases](https://cdn.who.int/media/docs/default-source/classification/icd/icd11/a72_29-en_icd-11-adoption.pdf?sfvrsn=d10b6c4_10&download=true) | World Health Organization (WHO) — Seventy-second World Health Assembly | 2019-05-28 | 1 |
| `who:classifications-whofic` | [Classifications and terminologies (WHO Family of International Classifications)](https://www.who.int/standards/classifications) | World Health Organization (WHO) | unknown（取得時点） | 0 |
| `who:icd-history` | [History of the development of the ICD](https://cdn.who.int/media/docs/default-source/classification/icd/historyoficd.pdf) | World Health Organization (WHO) | unknown（PDF作成日2004-07-06） | 0 |
| `who:icd-overview` | [International Classification of Diseases (ICD)](https://www.who.int/standards/classifications/classification-of-diseases) | World Health Organization (WHO) | unknown（取得時点。ニュース欄の最新=2026-02-16「ICD-11 2026 Release」） | 0 |
| `who:icd10-official-updates` | [List of Official ICD-10 updates](https://www.who.int/standards/classifications/classification-of-diseases/list-of-official-icd-10-updates) | World Health Organization (WHO) | unknown（更新リスト1996〜2019） | 0 |
| `who:icd11-in-effect-2022` | [WHO’s new International Classification of Diseases (ICD-11) comes into effect](https://www.who.int/news/item/11-02-2022-who-s-new-international-classification-of-diseases-(icd-11)-comes-into-effect) | World Health Organization (WHO) | 2022-02-11 | 0 |
| `who:icd11-release-2018` | [WHO releases new International Classification of Diseases (ICD 11)](https://www.who.int/news/item/18-06-2018-who-releases-new-international-classification-of-diseases-(icd-11)) | World Health Organization (WHO) | 2018-06-18 | 0 |
| `who:icf` | [International Classification of Functioning, Disability and Health (ICF)](https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health) | World Health Organization (WHO) | unknown（取得時点） | 0 |
| `who:whofic-network` | [WHO-FIC Family of International Classifications Network](https://www.who.int/standards/classifications/who-fic-maintenance) | World Health Organization (WHO) | unknown（取得時点） | 0 |

## 医療保険・介護保険・診療報酬・DPC

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `ins:dpc-coding-text-v7` | [DPC／PDPS 傷病名コーディングテキスト 改定版（第７版）](https://www.mhlw.go.jp/content/12400000/001684575.pdf) | 厚生労働省保険局医療課 | 令和8年6月（第7版） | 82 |
| `ins:r08-kihon-shisetsukijun-tsuchi` | [基本診療料の施設基準等及びその届出に関する手続きの取扱いについて（令和８年３月５日保医発0305第７号）](https://www.mhlw.go.jp/content/12400000/001776040.pdf) | 厚生労働省保険局医療課 | 令和8年3月5日（令和8年12月2日訂正反映版「1202訂正後」） | 66 |
| `ins:dpc-chosa-setsumei-2026` | [2026年度 DPCの評価・検証等に係る調査（退院患者調査）実施説明資料](https://www.mhlw.go.jp/content/12400000/001679918.pdf) | 厚生労働省（令和8年度DPC調査事務局作成） | 2026年3月25日時点 | 50 |
| `ins:r08-kaitei-gaiyo-dpc` | [令和８年度診療報酬改定の概要 ５.入院（DPC/PDPS）](https://www.mhlw.go.jp/content/12400000/001696832.pdf) | 厚生労働省保険局医療課 | unknown（令和8年度改定説明資料。対象病院数は令和8年6月1日時点見込み） | 38 |
| `ins:r08-dpc-ryuijiko` | [厚生労働大臣が指定する病院の病棟における療養に要する費用の額の算定方法の一部改正等に伴う実施上の留意事項について（令和８年３月18日保医発0318第４号）](https://www.mhlw.go.jp/content/12400000/001676573.pdf) | 厚生労働省保険局医療課 | 令和8年3月18日（令和8年6月1日適用） | 24 |
| `ins:dpc-gaiyo-kangaekata` | [DPC制度（DPC/PDPS）の概要と基本的な考え方](https://www.mhlw.go.jp/file/05-Shingikai-12404000-Hokenkyoku-Iryouka/0000142247.pdf) | 厚生労働省（中央社会保険医療協議会 資料） | 中医協 総-3-1（平成23年1月21日）／診調組 D-2-1（平成28年11月9日） | 21 |
| `ins:r08-ika-ryuijiko` | [診療報酬の算定方法の一部改正に伴う実施上の留意事項について（令和８年３月５日保医発0305第６号）別添１ 医科診療報酬点数表に関する事項](https://www.mhlw.go.jp/content/12400000/001776038.pdf) | 厚生労働省保険局医療課 | 令和8年3月5日（令和8年12月2日訂正反映版「1202訂正後」） | 17 |
| `ins:wagakuni-iryouhoken` | [我が国の医療保険について（PDF版）](https://www.mhlw.go.jp/content/12400000/001416337.pdf) | 厚生労働省 | unknown（掲載データの最新時点は令和6年6月現在） | 15 |
| `ins:hokengai-heiyou-page` | [保険外併用療養費制度について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/sensiniryo/index_00007.html) | 厚生労働省 | unknown（ページに更新日表記なし） | 10 |
| `ins:r08-kisaiyoryo-betten1` | [「診療報酬請求書等の記載要領等について」等の一部改正について（令和８年３月27日保医発0327第２号）別添１](https://www.mhlw.go.jp/content/12400000/001757375.pdf) | 厚生労働省保険局医療課 | 令和8年3月27日（令和8年10月7日訂正反映版「1007訂正後」） | 10 |
| `ins:r08-ika-tensuhyo` | [診療報酬の算定方法の一部を改正する件（令和８年厚生労働省告示第69号）別表第一 医科診療報酬点数表](https://www.mhlw.go.jp/content/12400000/001686842.pdf) | 厚生労働省（厚生労働大臣告示） | 令和8年3月5日告示、令和8年6月1日適用 | 7 |
| `ins:kaigo-hoken-kaisei-r08` | [社会福祉法等の一部を改正する法律の概要について（令和８年（2026年）介護保険法改正）](https://www.mhlw.go.jp/content/001717214.pdf) | 厚生労働省 | unknown（令和8年法律第51号の概要。施行は原則令和9年4月1日） | 6 |
| `ins:kougaku-page` | [高額療養費制度を利用される皆さまへ](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/juuyou/kougakuiryou/index.html) | 厚生労働省 | 2026-07-31（ページ更新日） | 6 |
| `ins:kaigo-hoken-gaiyo` | [介護保険制度の概要](https://www.mhlw.go.jp/content/001512842.pdf) | 厚生労働省老健局 | 令和7年7月 | 5 |
| `ins:kokuho-shinsa-seido` | [診療報酬の審査制度](https://www.kokuho.or.jp/inspect/inspect_rezept.html) | 公益社団法人国民健康保険中央会 | unknown（ページに更新日表記なし） | 5 |
| `ins:r08-kaitei-gaiyo-ika` | [令和８年度診療報酬改定について【医科全体版】](https://www.mhlw.go.jp/content/12400000/001745823.pdf) | 厚生労働省保険局医療課 | 令和8年9月4日版 | 5 |
| `ins:kaigo-tokutei-shippei` | [特定疾病の選定基準の考え方](https://www.mhlw.go.jp/topics/kaigo/nintei/gaiyo3.html) | 厚生労働省 | unknown（※印は平成18年4月追加・見直し） | 4 |
| `ins:hpdx-ichiduke` | [ＤＸ審査支払機構の位置づけ](https://www.hpdx.or.jp/about/rinen/soshikigaiyo_01.html) | 医療情報基盤・診療報酬審査支払機構 | 2026-10-01（最終更新日） | 3 |
| `ins:hpdx-kaiso` | [令和8年10月より支払基金はDX審査支払機構となりました](https://www.hpdx.or.jp/about/s_kaikaku/dxkikou_oshirase_1.html) | 医療情報基盤・診療報酬審査支払機構 | 2026-10-22（最終更新日） | 3 |
| `ins:kougaku-minaoshi-r0808` | [高額療養費制度の見直しについて（令和８年８月診療分から）](https://www.mhlw.go.jp/content/001726232.pdf) | 厚生労働省 | 令和8年8月診療分から（令和8年8月～令和9年7月の限度額表） | 3 |
| `ins:koureisha-iryou-seido` | [高齢者医療制度について](https://www.mhlw.go.jp/content/12400000/001255211.pdf) | 厚生労働省 | unknown（数値は令和6年度予算ベース） | 3 |
| `ins:iryouhoken-kaisei-r08-point` | [今回の医療保険制度改革のポイント](https://www.mhlw.go.jp/content/12400000/001672604.pdf) | 厚生労働省 | unknown（2026年5月29日成立の健康保険法等改正のポイント） | 2 |
| `ins:kougaku-sankou` | [高額療養費制度に関する参考資料](https://www.mhlw.go.jp/content/001729632.pdf) | 厚生労働省 | unknown（令和7年12月16日専門委員会資料等を収録、令和8年8月～の限度額表あり） | 2 |
| `ins:r08-kaitei-top` | [令和８年度診療報酬改定について](https://www.mhlw.go.jp/stf/newpage_67729.html) | 厚生労働省 | unknown（掲載は令和8年10月29日付通知まで） | 2 |
| `ins:r08-kihon-shisetsukijun-kokuji` | [基本診療料の施設基準等の一部を改正する件（令和８年厚生労働省告示第70号）](https://www.mhlw.go.jp/content/12400000/001675854.pdf) | 厚生労働省（厚生労働大臣告示） | 令和8年3月5日告示、令和8年6月1日適用 | 2 |
| `ins:hokengai-heiyou-pdf` | [保険外併用療養費制度について（資料）](https://www.mhlw.go.jp/content/12400000/001471580.pdf) | 厚生労働省 | unknown（日付記載なし。選定療養に長期収載品・精子の凍結及び融解を含む版） | 1 |
| `ins:iryouhoken-kaisei-r08-page` | [医療保険制度改正法が成立しました](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/newpage_00014.html) | 厚生労働省 | 2026-05-29（ページ更新日、健康保険法等の一部を改正する法律の成立日） | 1 |
| `ins:kaigo-nintei-gaiyo` | [要介護認定に係る制度の概要](https://www.mhlw.go.jp/topics/kaigo/nintei/gaiyo1.html) | 厚生労働省 | unknown（ページに更新日表記なし） | 1 |
| `ins:r08-kaitei-gaiyo-zentai` | [令和８年度診療報酬改定について【全体概要版】](https://www.mhlw.go.jp/content/12400000/001745822.pdf) | 厚生労働省保険局医療課 | 令和8年3月10日版 | 1 |
| `ins:hpdx-iryoseido` | [医療保険制度について](https://www.hpdx.or.jp/about/rinen/iryoseido/index.html) | 医療情報基盤・診療報酬審査支払機構 | unknown（医療保険の体系図は令和5年4月時点） | 0 |
| `ins:iryou-johoka-suishin-gaiyo` | [医療情報化推進方針の概要について](https://www.mhlw.go.jp/content/10808000/001756599.pdf) | 厚生労働省（政策統括官付医療情報基盤担当参事官室） | unknown（2026年9月30日告示・10月1日適用の推進方針（令和8年厚労省告示第370号）を記載） | 0 |

## 医療管理・医療安全・医療提供体制

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `mgmt:innai-kansen-tsuchi-h26` | [医療機関における院内感染対策について（医政地発1219第1号）](https://www.mhlw.go.jp/content/10800000/000845013.pdf) | 厚生労働省医政局地域医療計画課 | 平成26年12月19日 | 27 |
| `mgmt:quality-outcome-process-h23` | [医療の成果に関する指標（アウトカム指標）及び過程に関する指標（プロセス指標）の取扱い（医療情報の提供のあり方等に関する検討会〈第8回〉資料1）](https://www.mhlw.go.jp/stf/shingi/2r9852000001u0or-att/2r9852000001u0tr.pdf) | 厚生労働省 | 平成23年11月4日 | 26 |
| `mgmt:byouinhoukoku-yougo` | [用語の解説（医療施設調査・病院報告）](https://www.mhlw.go.jp/toukei/list/dl/12yougo.pdf) | 厚生労働省 | unknown（PDF更新日 2026-09-08。介護療養病床の算式を含む） | 25 |
| `mgmt:jqhyouka-guidebook` | [病院機能評価ガイドブック（第4版）](https://www.jq-hyouka.jcqhc.or.jp/wp-content/uploads/2024/12/866cd580e7cc0f3f080c891544910e08.pdf) | 公益財団法人日本医療機能評価機構 | 2024年12月 | 18 |
| `mgmt:ianzen-sougou-taisaku-h14` | [医療安全推進総合対策 〜医療事故を未然に防止するために〜](https://www.mhlw.go.jp/topics/2001/0110/dl/tp1030-1c.pdf) | 厚生労働省（医療安全対策検討会議） | 平成14年4月17日 | 16 |
| `mgmt:iryoukeikaku-taisei-tsuchi` | [疾病・事業及び在宅医療に係る医療体制について（医政地発0331第14号）](https://www.mhlw.go.jp/content/001103126.pdf) | 厚生労働省医政局地域医療計画課 | 令和5年3月31日（最終改正 令和8年6月10日 医政地発0610第1号） | 15 |
| `mgmt:ianzen-r8-sochi-tsuchi` | [病院等における医療の安全を確保するための措置について（医政発0331第72号）](https://www.mhlw.go.jp/content/10800000/001685651.pdf) | 厚生労働省 | 令和8年3月31日 | 14 |
| `mgmt:ikisapo-slide-detail` | [医師の働き方改革〜患者さんと医師の未来のために〜（解説スライド 詳細編）](https://iryou-kinmukankyou.mhlw.go.jp/files/Attachment/488/%E5%8C%BB%E5%B8%AB%E3%81%AE%E5%83%8D%E3%81%8D%E6%96%B9%E6%94%B9%E9%9D%A9%E8%A7%A3%E8%AA%AC%E3%82%B9%E3%83%A9%E3%82%A4%E3%83%89%E3%80%8C%E5%8C%BB%E5%B8%AB%E3%81%AE%E5%83%8D%E3%81%8D%E6%96%B9%E6%94%B9%E9%9D%A9%EF%BD%9E%E6%82%A3%E8%80%85%E3%81%95%E3%82%93%E3%81%A8%E5%8C%BB%E5%B8%AB%E3%81%AE%E6%9C%AA%E6%9D%A5%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AB%EF%BD%9E%E3%80%8D_%E8%A9%B3%E7%B4%B0%E7%B7%A8.pdf) | 厚生労働省（いきいき働く医療機関サポートWeb〈いきサポ〉掲載） | unknown（PDF作成日 2023-07-02） | 13 |
| `mgmt:chiiki-shien-h10-tsuchi` | [医療法の一部を改正する法律の施行について（抄）（健政発第639号）](https://www.mhlw.go.jp/content/10800000/000902368.pdf) | 厚生省健康政策局（厚生労働省掲載） | 平成10年5月19日 | 11 |
| `mgmt:ianzen-kanrisha-shishin-r2` | [医療安全管理者の業務指針および養成のための研修プログラム作成指針 ―医療安全管理者の質の向上のために―](https://www.mhlw.go.jp/content/10800000/000898761.pdf) | 厚生労働省医政局総務課医療安全推進室 | 令和2年3月改定 | 11 |
| `mgmt:jikojoho-youkou` | [医療事故情報収集等事業 事業要綱](https://www.med-safe.jp/pdf/youkou_jiko_202604.pdf) | 公益財団法人日本医療機能評価機構 医療事故防止事業部 | 2026年4月（2026年4月1日適用） | 9 |
| `mgmt:jqhyouka-type` | [機能種別と評価項目](https://www.jq-hyouka.jcqhc.or.jp/accreditation/hospital_type/) | 公益財団法人日本医療機能評価機構 | 2025-03-27（ページのmodified_time） | 9 |
| `mgmt:sanka-compensation` | [産科医療補償制度の詳細｜脳性麻痺に対する補償について](http://www.sanka-hp.jcqhc.or.jp/outline/compensation.html) | 公益財団法人日本医療機能評価機構（産科医療補償制度） | unknown | 9 |
| `mgmt:iryoukeikaku-tsuchi` | [医療計画について（医政発0331第16号、別添「医療計画作成指針」）](https://www.mhlw.go.jp/content/001751758.pdf) | 厚生労働省 | 令和5年3月31日（最終改正 令和8年9月18日 医政発0918第8号） | 6 |
| `mgmt:chiikikousou-guideline-2040` | [地域医療構想策定ガイドライン（令和8年7月3日付け医政発0703第4号別添）](https://www.mhlw.go.jp/content/10800000/001718620.pdf) | 厚生労働省医政局 | 令和8年7月3日（医政発0703第4号別添。文書内の日付表記なし、日付は医政発0805第3号の記載による） | 5 |
| `mgmt:chiikikousou-guideline-h29` | [地域医療構想策定ガイドライン（平成29年3月31日付け医政発0331第57号別添）](https://www.mhlw.go.jp/content/10800000/001621958.pdf) | 厚生労働省 | 平成29年3月31日（医政発0331第57号別添。文書内の日付表記なし、日付は掲載ページの記載による） | 5 |
| `mgmt:sanka-system` | [産科医療補償制度の仕組み](http://www.sanka-hp.jcqhc.or.jp/outline/system.html) | 公益財団法人日本医療機能評価機構（産科医療補償制度） | unknown | 5 |
| `mgmt:ianzen-r8-shourei-ryuui` | [医療法施行規則の一部を改正する省令の施行に伴う留意事項等について（医政地発0331第1号）](https://www.mhlw.go.jp/content/10800000/001687485.pdf) | 厚生労働省 | 令和8年3月31日 | 4 |
| `mgmt:ikisapo-outline` | [勤務環境の改善とは（いきいき働く医療機関サポートWeb〈いきサポ〉）](https://iryou-kinmukankyou.mhlw.go.jp/outline/) | 厚生労働省（いきサポ） | unknown | 4 |
| `mgmt:jikocho-qa` | [医療事故調査制度に関するQ&A（全体版）](https://www.mhlw.go.jp/content/10800000/001732095.pdf) | 厚生労働省 | 平成27年9月28日更新 | 4 |
| `mgmt:byouinhoukoku-r07-kekka` | [令和７(2025)年医療施設（動態）調査・病院報告の概況 Ⅱ病院報告](https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/25/dl/03byouin07.pdf) | 厚生労働省政策統括官（総合政策、労使関係担当） | 令和7(2025)年 | 3 |
| `mgmt:jqhyouka-summary` | [病院機能評価とは](https://www.jq-hyouka.jcqhc.or.jp/about/summary/) | 公益財団法人日本医療機能評価機構 | 2025-03-27（ページのmodified_time） | 3 |
| `mgmt:jscp-bom2025-gaiyou` | [患者状態アウトカム用語集 Basic Outcome Master®（BOM）Version 2025 概要](https://www.jscp.gr.jp/img/publ/bom/bom2025_gaiyou.pdf) | 一般社団法人 日本クリニカルパス学会 医療情報委員会 | Version 2025（2025年5月12日） | 3 |
| `mgmt:quality-taiseiseibi-r3` | [医療の質向上のための体制整備事業 〜現況について〜（第17回医療情報の提供内容等のあり方に関する検討会 資料2-2）](https://www.mhlw.go.jp/content/10800000/000796783.pdf) | 公益財団法人日本医療機能評価機構（厚生労働省検討会資料として掲載） | 令和3年6月24日 | 3 |
| `mgmt:tokutei-kinou-gaiyou` | [特定機能病院制度の概要](https://www.mhlw.go.jp/content/10800000/001018535.pdf) | 厚生労働省 | 承認病院数は令和8年4月24日現在（88病院、うち大学病院本院79） | 3 |
| `mgmt:tokutei-kinou-jikou-tsuchi` | [特定機能病院に関する事項について（医政発0424第9号）](https://www.mhlw.go.jp/content/10800000/000833195.pdf) | 厚生労働省 | 令和8年4月24日（改正 令和8年6月4日、最終改正 令和8年8月28日 医政発0828第13号） | 3 |
| `mgmt:chiiki-shien-gaiyou` | [地域医療支援病院制度の概要](https://www.mhlw.go.jp/content/10800000/001350751.pdf) | 厚生労働省 | 承認病院数は令和6年9月現在（707） | 2 |
| `mgmt:ianzen-keii` | [主な医療安全関連の経緯](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/i-anzen/keii/newpage_76186.html) | 厚生労働省 | unknown（年表の最終記載は令和8年4月） | 2 |
| `mgmt:iryou-taiwa-shishin-r8` | [医療対話推進者の業務指針及び養成のための研修プログラム作成指針 ―説明と対話の文化の醸成のために―](https://www.mhlw.go.jp/content/10800000/001665437.pdf) | 厚生労働省（研究班作成、令和8年1月23日通知別添1） | 令和8年1月改定 | 2 |
| `mgmt:iryoushisetsu-r07-gaiyou` | [令和７(2025)年医療施設（動態）調査・病院報告の概況 調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/25/dl/01tyousa07.pdf) | 厚生労働省政策統括官（総合政策、労使関係担当） | 令和7(2025)年（概況は令和8年9月29日公表） | 2 |
| `mgmt:ishi-hatarakikata-gaiyou` | [医師に対する時間外・休日労働の上限規制と健康確保措置の適用（2024年4月〜）（医師の働き方改革概要）](https://www.mhlw.go.jp/content/10800000/001727403.pdf) | 厚生労働省 | 2024年4月〜の制度概要（作成日の記載なし） | 2 |
| `mgmt:byoushoukinou-gaiyou-r8` | [医療機関機能・病床機能報告の概要](https://www.mhlw.go.jp/content/001759088.pdf) | 厚生労働省 | unknown（令和8年度報告用の資料） | 1 |
| `mgmt:chiikikousou-susumekata` | [地域医療構想について（地域医療構想の基本的な進め方について）](https://www.mhlw.go.jp/content/10800000/001621986.pdf) | 厚生労働省 | unknown | 1 |
| `mgmt:jikocho-sekou-tsuchi-h27` | [地域における医療及び介護の総合的な確保を推進するための関係法律の整備等に関する法律の一部の施行（医療事故調査制度）について（医政発0508第1号）](https://www.mhlw.go.jp/content/10800000/001732075.pdf) | 厚生労働省 | 平成27年5月8日 | 1 |
| `mgmt:jikojoho-mhlw` | [医療事故情報収集等事業について](https://www.mhlw.go.jp/stf/newpage_22786.html) | 厚生労働省 | unknown | 1 |
| `mgmt:byoushoukinou-page` | [医療機関機能・病床機能報告](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000055891.html) | 厚生労働省 | 更新日 令和8年10月30日（ページ内お知らせの最新） | 0 |
| `mgmt:chiiki-shien-page` | [地域医療支援病院について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137801_00015.html) | 厚生労働省 | 承認数は令和8年9月1日現在（736医療機関） | 0 |
| `mgmt:chiikikousou-2025` | [2025年に向けた地域医療構想](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000080850.html) | 厚生労働省 | unknown（ページ内の最新記載は令和8年4月1日付通知） | 0 |
| `mgmt:chiikikousou-2040` | [2040年に向けた地域医療構想](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000080850_00014.html) | 厚生労働省 | unknown（ページ内の最新記載は令和8年10月時点のアドバイザー名簿・令和8年8月5日付通知） | 0 |
| `mgmt:chiikikousou-keii` | [地域医療構想に関する主な経緯](https://www.mhlw.go.jp/content/10800000/001476721.pdf) | 厚生労働省 | unknown（記載はR6年度まで） | 0 |
| `mgmt:chiikikousou-sakusei-tsuchi-r8` | [地域医療構想の作成について（医政発0805第3号）](https://www.mhlw.go.jp/content/10800000/001734247.pdf) | 厚生労働省 | 令和8年8月5日 | 0 |
| `mgmt:ianzen-tsuchi-list` | [法令・通知等（医療安全対策）](https://www.mhlw.go.jp/stf/newpage_03125.html) | 厚生労働省 | unknown（一覧の最新掲載は令和8年10月7日） | 0 |
| `mgmt:innai-kansen-page` | [院内感染対策について](https://www.mhlw.go.jp/stf/newpage_21747.html) | 厚生労働省 | unknown（ページ内の最新お知らせは2026年10月1日） | 0 |
| `mgmt:iryoukeikaku-index` | [医療計画](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/iryou_keikaku/index.html) | 厚生労働省 | unknown（ページ内の最新記載は令和8年9月18日一部改正） | 0 |
| `mgmt:ishi-hatarakikata-kokumin` | [「医師の働き方改革」を考える](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/ishi-hatarakikata_64393.html) | 厚生労働省 | unknown | 0 |
| `mgmt:ishi-hatarakikata-mhlw` | [医師の働き方改革](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/ishi-hatarakikata_34355.html) | 厚生労働省 | unknown（ページ内の最新記載は令和8年11月30日までの期間の案内） | 0 |
| `mgmt:jikocho-overview` | [医療事故調査制度について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_75217.html) | 厚生労働省 | unknown（ページ内の最新記載は令和4年12月7日一部改正の支援団体告示） | 0 |
| `mgmt:jikocho-tsuchi-h28` | [医療法施行規則の一部を改正する省令の施行について（医政発0624第3号）](https://www.mhlw.go.jp/content/10800000/001732079.pdf) | 厚生労働省 | 平成28年6月24日 | 0 |
| `mgmt:jikojoho-summary` | [医療事故情報収集等事業の概要](https://www.med-safe.jp/pdf/BusinessSummary.pdf) | 公益財団法人日本医療機能評価機構 医療事故防止事業部 | 2025年9月 | 0 |
| `mgmt:jqhyouka-history` | [事業の歴史（病院機能評価事業）](https://www.jq-hyouka.jcqhc.or.jp/outline/history/) | 公益財団法人日本医療機能評価機構 | 2023-04-26（ページのmodified_time） | 0 |
| `mgmt:medsafe-about` | [当機構について（ご挨拶・沿革・実績）](https://www.medsafe.or.jp/about) | 一般社団法人日本医療安全調査機構（医療事故調査・支援センター） | ご挨拶 更新日2024/2/29・沿革 更新日2024/8/9（実績欄は2026年3月の公表まで記載） | 0 |
| `mgmt:medsafe-faq` | [よくあるご質問（医療事故調査・支援センター事業）](https://www.medsafe.or.jp/survey/faq) | 一般社団法人日本医療安全調査機構（医療事故調査・支援センター） | 更新日 2025/06/13 | 0 |
| `mgmt:medsafe-survey` | [医療事故調査・支援センター事業（医療事故調査制度とは）](https://www.medsafe.or.jp/survey) | 一般社団法人日本医療安全調査機構（医療事故調査・支援センター） | 更新日 2025/6/16 | 0 |
| `mgmt:rinshou-chukaku-page` | [臨床研究中核病院について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/tyukaku.html) | 厚生労働省 | unknown（一覧の最新承認は令和7年5月30日の広島大学病院） | 0 |
| `mgmt:rinshou-chukaku-tsuchi` | [医療法の一部改正（臨床研究中核病院関係）の施行等について（医政発0331第69号）改正後全文](https://www.mhlw.go.jp/content/10800000/000832339.pdf) | 厚生労働省 | 平成27年3月31日（令和3年9月9日改正までを反映した改正後全文） | 0 |
| `mgmt:sanka-mhlw` | [産科医療補償制度について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/i-anzen/sanka-iryou/index.html) | 厚生労働省 | unknown（本文に「令和4年4月現在」の記載） | 0 |
| `mgmt:sanka-purpose` | [産科医療補償制度の目的と創設経緯](http://www.sanka-hp.jcqhc.or.jp/outline/purpose.html) | 公益財団法人日本医療機能評価機構（産科医療補償制度） | unknown | 0 |
| `mgmt:setsumei-jikocho` | [医療事故調査制度について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001730606.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる。本文は令和7年12月までの実績・令和7年6月27日検討会資料を含む） | 0 |
| `mgmt:setsumei-jikojoho` | [医療事故情報収集等事業について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001749484.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる。本文に令和8年6月30日現在の数値あり） | 0 |
| `mgmt:setsumei-kanritaisei` | [医療機関の医療安全管理体制について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001749488.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる。本文は令和8年省令改正による第1条の11第5号・第6号新設を反映） | 0 |
| `mgmt:setsumei-r8kaisei` | [医療安全に係る諸施策 令和８年度の改正内容について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001730610.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる。本文は令和8年3月31日通知・令和8年4月1日施行の改正を説明） | 0 |
| `mgmt:setsumei-sanka` | [産科医療補償制度について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001749486.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる） | 0 |
| `mgmt:setsumei-shiencenter` | [医療安全支援センターおよび医療安全支援センター総合支援事業について（医療安全施策にかかる説明資料）](https://www.mhlw.go.jp/content/10800000/001749487.pdf) | 厚生労働省医政局医療経営改革課 医療安全推進・医務指導室 | 表紙記載2021年4月1日（様式上の日付とみられる。設置状況は令和7年7月1日時点） | 0 |
| `mgmt:tokutei-kinou-ichiran` | [特定機能病院の承認状況](https://www.mhlw.go.jp/content/10800000/001596327.pdf) | 厚生労働省 | 令和8年10月1日現在 | 0 |
| `mgmt:tokutei-kinou-page` | [特定機能病院について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000137801.html) | 厚生労働省 | unknown（ページ内の最新記載は一覧表〈令和8年10月1日〉・通知の令和8年8月28日最終改正） | 0 |

## 医療情報・個人情報・標準化・医療DX

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `info:mhlw-anzen-gl7-unyo` | [医療情報システムの安全管理に関するガイドライン 第7.0版 システム運用編](https://www.mhlw.go.jp/content/10808000/001716295.pdf) | 厚生労働省 | 第7.0版（令和8年6月） | 36 |
| `info:medis-master-gaiyou-v25` | [標準マスターの概要と使い方 第25版](https://www.medis.or.jp/7_kikaku/hanbai/file/DL_master%5Ever25_202607.pdf) | 一般財団法人医療情報システム開発センター（MEDIS-DC） | 第25版（2026（令和8）年7月） | 29 |
| `info:mhlw-shinryojoho-teikyo-shishin` | [診療情報の提供等に関する指針の策定について〔医師法〕（別添: 診療情報の提供等に関する指針）](https://www.mhlw.go.jp/web/t_doc?dataId=00tb3403&dataType=1&pageNo=1) | 厚生労働省医政局長通知（厚生労働省法令等データベース） | 平成15年9月12日 医政発第0912001号（DB掲載の現行本文。令和5年1月25日医政発0125第7号の改正を反映） | 28 |
| `info:ppc-iryoukaigo-guidance` | [医療・介護関係事業者における個人情報の適切な取扱いのためのガイダンス](https://www.ppc.go.jp/files/pdf/260401_iryoukaigo_guidance.pdf) | 個人情報保護委員会・厚生労働省 | 平成29年4月14日（令和8年4月一部改正） | 28 |
| `info:mhlw-anzen-gl7-gaisetsu` | [医療情報システムの安全管理に関するガイドライン 第7.0版 概説編](https://www.mhlw.go.jp/content/10808000/001716290.pdf) | 厚生労働省 | 第7.0版（令和8年6月） | 22 |
| `info:mhlw-anzen-gl7-kikaku` | [医療情報システムの安全管理に関するガイドライン 第7.0版 企画管理編](https://www.mhlw.go.jp/content/10808000/001716292.pdf) | 厚生労働省 | 第7.0版（MHLW掲載表記: 令和8年5月） | 20 |
| `info:mhlw-ebunsho-shiko-tsuchi` | [民間事業者等が行う書面の保存等における情報通信の技術の利用に関する法律等の施行等について〔医療法〕](https://www.mhlw.go.jp/web/t_doc?dataId=00tb2663&dataType=1&pageNo=1) | 厚生労働省（医政局長・医薬食品局長・保険局長通知。厚生労働省法令等データベース） | 平成17年3月31日 医政発第0331009号・薬食発第0331020号・保発第0331005号（DB掲載本文。平成28年3月31日改正を反映） | 14 |
| `info:mhlw-anzen-gl7-qa` | [医療情報システムの安全管理に関するガイドライン Q&A（第7.0版）](https://www.mhlw.go.jp/content/10808000/001752355.pdf) | 厚生労働省 | 令和8年9月（MHLW掲載表記） | 13 |
| `info:mhlw-online-shinryo-shishin` | [オンライン診療の適切な実施に関する指針](https://www.mhlw.go.jp/content/001685701.pdf) | 厚生労働省 | 平成30年3月（令和8年4月改訂） | 13 |
| `info:mhlw-hs-standards-r0701` | [「保健医療情報分野の標準規格（厚生労働省標準規格）について」の一部改正について](https://www.mhlw.go.jp/content/10800000/001389373.pdf) | 厚生労働省（大臣官房参事官（情報化担当）・医薬産業振興・医療情報審議官） | 令和7年1月29日（情参発0129第1号・産情発0129第2号） | 12 |
| `info:mhlw-anzen-gl7-keiei` | [医療情報システムの安全管理に関するガイドライン 第7.0版 経営管理編](https://www.mhlw.go.jp/content/10808000/001716291.pdf) | 厚生労働省 | 第7.0版（令和8年6月） | 11 |
| `info:mhlw-denkaru-gaiyou-annai-v21` | [電子カルテ情報共有サービス 概要案内 2.1.0版【医療機関、薬局の方々へ】](https://www.mhlw.go.jp/content/10800000/001457777.pdf) | 厚生労働省医政局 | 2.1.0版（令和8年7月） | 8 |
| `info:mhlw-hozonbasho-tsuchi` | [診療録等の保存を行う場所について〔医療法〕（医政発第0329003号・保発第0329001号）](https://www.mhlw.go.jp/web/t_doc?dataId=00ta6739&dataType=1&pageNo=1) | 厚生労働省（医政局長・保険局長通知。厚生労働省法令等データベース） | 平成14年3月29日（DB掲載本文。平成25年3月25日改正までを反映） | 7 |
| `info:cao-jisedai-kaisei-iryoukikan` | [改正次世代医療基盤法について（医療機関編）](https://www8.cao.go.jp/iryou/kouhou/pdf/kaisei_jisedaiiryou_iryoukikan.pdf) | 内閣府 健康・医療戦略推進事務局 | 2024年4月 | 6 |
| `info:helics-hs011-dicom-report` | [HS011 医療情報標準化レポート 医療におけるデジタル画像と通信（DICOM）](https://square.umin.ac.jp/helics/html/files/HS011/HS011_rep20180428_JIRA.pdf) | 医療情報標準化推進協議会（HELICS協議会）／日本画像医療システム工業会（JIRA） | 2018.04 | 6 |
| `info:mhlw-anzen-gl7-kaitei-gaiyou` | [医療情報システムの安全管理に関するガイドライン第7.0版の概要及び主な改定内容](https://www.mhlw.go.jp/content/10808000/001102596.pdf) | 厚生労働省（医政局 医療情報担当参事官室） | 2026（令和8）年5月29日（第32回 健康・医療・介護情報利活用検討会 医療等情報利活用WG 資料5） | 6 |
| `info:cas-iryoudx-kouteihyou` | [医療DXの推進に関する工程表](https://www.cas.go.jp/jp/seisaku/iryou_dx_suishin/pdf/suisin_kouteihyou.pdf) | 内閣官房 医療DX推進本部 | 令和5年6月2日 医療DX推進本部決定（決定日はCASページの表記） | 5 |
| `info:ihej-about` | [日本IHE協会 概要](https://www.ihe-j.org/about/) | 一般社団法人日本IHE協会（IHE-J） | unknown | 5 |
| `info:mhlw-iryojohoka-suishin-houshin` | [医療情報化推進方針（令和8年厚生労働省告示第370号）](https://www.mhlw.go.jp/content/12600000/001756943.pdf) | 厚生労働省（厚生労働大臣） | 令和8年9月30日告示、令和8年10月1日適用 | 5 |
| `info:mhlw-myna-shikakukakuninsho-r0808` | [【資料】マイナ保険証と資格確認書について（2026年8月時点）](https://www.mhlw.go.jp/content/10200000/001576519.pdf) | 厚生労働省 | 2026年8月時点 | 5 |
| `info:mhlw-online-shikaku` | [オンライン資格確認について（医療機関・施術所等、システムベンダ向け）](https://www.mhlw.go.jp/stf/newpage_08280.html) | 厚生労働省 | お知らせの最新: 2025年12月1日（取得時点） | 5 |
| `info:mhlw-denkaru-kyouyuu` | [電子カルテ情報共有サービス](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/johoka/denkarukyouyuu.html) | 厚生労働省 | 更新情報の最新: 2026年9月10日（取得時点） | 4 |
| `info:mhlw-denshi-shohousen` | [電子処方箋](https://www.mhlw.go.jp/stf/denshishohousen.html) | 厚生労働省 | 更新情報の最新: 2026年10月5日（取得時点） | 4 |
| `info:mhlw-online-shinryo-hou-sekou` | [医療法等の一部を改正する法律の一部の施行等について（オンライン診療関係）（医政発0327第5号）](https://www.mhlw.go.jp/content/001681277.pdf) | 厚生労働省医政局長 | 令和8年3月27日 | 4 |
| `info:mhlw-zenkoku-iryojoho-platform` | [全国医療情報プラットフォームの全体像（イメージ）](https://www.mhlw.go.jp/content/12600000/001332014.pdf) | 厚生労働省 | 第4回「医療DX令和ビジョン2030」厚生労働省推進チーム（令和5年8月30日）資料2-2 一部改変 | 4 |
| `info:helics-hs009-ihe-pdi-report` | [HS009 医療情報標準化レポート IHE統合プロファイル「可搬型医用画像」およびその運用指針](https://square.umin.ac.jp/helics/html/files/HS009/HS009_rep20130705_JAMI.pdf) | 医療情報標準化推進協議会（HELICS協議会）／日本医療情報学会 | 2013.07.05 | 3 |
| `info:helics-hs038-fhir-referral-report` | [HS038 医療情報標準化協議会レポート 診療情報提供書HL7FHIR記述仕様](https://square.umin.ac.jp/helics/html/files/HS038/HS038_report_2021012-1.pdf) | 医療情報標準化推進協議会（HELICS協議会）／日本HL7協会・日本医療情報学会 | 2022.02 | 3 |
| `info:mhlw-hozonbasho-kaisei-h25` | [「診療録等の保存を行う場所について」の一部改正について（医政発0325第15号・薬食発0325第9号・保発0325第5号）](https://www.mhlw.go.jp/file/06-Seisakujouhou-10800000-Iseikyoku/0000118707.pdf) | 厚生労働省 | 平成25年3月25日 | 3 |
| `info:cao-jisedai-sekou-r0604` | [医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する法律等の施行について（通知）](https://www8.cao.go.jp/iryou/hourei/pdf/sekou.pdf) | 内閣府・文部科学省・厚生労働省・経済産業省 | 令和6年4月1日（府医事第68号・5文科振第1349号・産情発0401第7号・20240322商局第8号） | 2 |
| `info:helics-hs026-ssmix2-report` | [HS026 医療情報標準化レポート SS-MIX2ストレージ仕様書および構築ガイドライン](https://square.umin.ac.jp/helics/html/files/HS026/HS026_rep20180428_JAMI.pdf) | 医療情報標準化推進協議会（HELICS協議会）／日本医療情報学会 | 2018.04 | 2 |
| `info:mhlw-denshibaitai-hozon-h11` | [診療録等の電子媒体による保存について（健政発第517号・医薬発第587号・保発第82号）](https://www.mhlw.go.jp/www1/houdou/1104/h0423-1_10.html) | 厚生省（健康政策局長・医薬安全局長・保険局長）／厚生労働省報道発表資料掲載 | 平成11年4月22日（平成17年3月31日限り廃止） | 2 |
| `info:mhlw-iryoukaigo-qa` | [「医療・介護関係事業者における個人情報の適切な取扱いのためのガイダンス」に関するQ&A（事例集）](https://www.mhlw.go.jp/content/001685013.pdf) | 個人情報保護委員会・厚生労働省 | 平成29年5月30日（令和8年4月一部改正） | 2 |
| `info:digital-myna-hokensho` | [マイナンバーカードの健康保険証利用](https://www.digital.go.jp/policies/mynumber/insurance-card) | デジタル庁 | 最終更新日: 2026年2月19日 | 1 |
| `info:jami-ssmix2` | [SS-MIX2仕様書・ガイドライン](https://www.jami.jp/jamistd/ss-mix2/) | 日本医療情報学会（JAMI） | Ver.1.2j（2026.08.14発行） | 1 |
| `info:mhlw-anzen-gl52-honpen` | [医療情報システムの安全管理に関するガイドライン 第5.2版（本編）](https://www.mhlw.go.jp/content/10808000/000936160.pdf) | 厚生労働省 | 第5.2版（令和4年3月）※第6.0版・第7.0版で改定済みの旧版 | 1 |
| `info:mhlw-johoka-index` | [医療情報のデジタル化と利活用（医療分野の情報化の推進）](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/johoka/index.html) | 厚生労働省 | 更新情報の最新: 2026年4月21日（厚生労働省標準規格はHS043まで掲載） | 1 |
| `info:mhlw-myna-hokensho` | [マイナンバーカードの健康保険証利用（マイナ保険証）について](https://www.mhlw.go.jp/stf/newpage_08277.html) | 厚生労働省 | 更新情報の最新: 2026年10月27日（取得時点） | 1 |
| `info:cao-jisedai-gaiyou` | [次世代医療基盤法について（概要）](https://www8.cao.go.jp/iryou/gaiyou/gaiyou.html) | 内閣府 健康・医療戦略推進事務局 | unknown（取得時点。実績データ2026年9月末へのリンクあり） | 0 |
| `info:cao-jisedai-hourei` | [次世代医療基盤法 関係法令・ガイドライン・通知・事務連絡](https://www8.cao.go.jp/iryou/hourei/hourei.html) | 内閣府 健康・医療戦略推進事務局 | unknown（ガイドライン最終改定の表示: 令和8年10月1日） | 0 |
| `info:cao-jisedai-houshin-r0603` | [医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する基本方針](https://www8.cao.go.jp/iryou/hourei/pdf/houshin.pdf) | 内閣府（閣議決定） | 令和6年3月15日閣議決定 | 0 |
| `info:cao-jisedai-seido` | [次世代医療基盤法 国民・患者の方（よくあるご質問）](https://www8.cao.go.jp/iryou/seido/seido.html) | 内閣府 健康・医療戦略推進事務局 | unknown | 0 |
| `info:cas-iryoudx-index` | [医療DX推進本部](https://www.cas.go.jp/jp/seisaku/iryou_dx_suishin/index.html) | 内閣官房 | unknown（掲載の最新は2023年6月2日 第2回本部） | 0 |
| `info:cas-iryoudx-kouteihyou-gaiyou` | [医療DXの推進に関する工程表（概要）](https://www.cas.go.jp/jp/seisaku/iryou_dx_suishin/pdf/suisin_gaiyou.pdf) | 内閣官房 医療DX推進本部 | 令和5年6月2日 医療DX推進本部決定の工程表の概要 | 0 |
| `info:helics-std-list` | [医療情報標準化指針一覧（医療情報標準化指針提案申請・採択状況）](https://square.umin.ac.jp/helics/html/helicsStdList.html) | 医療情報標準化推進協議会（HELICS協議会） | unknown（取得時点の一覧。HS045までHELICS採択） | 0 |
| `info:jami-standards` | [標準規格および関連資料（JAMI標準・HL7 FHIR記述仕様等）](https://www.jami.jp/jamistd/standards/) | 日本医療情報学会（JAMI） | unknown（取得時点。最新項目はePath HL7 FHIR記述仕様 2026年3月17日理事会承認） | 0 |
| `info:medis-byomei` | [ICD10対応標準病名マスター トップページ](https://www2.medis.or.jp/stdcd/byomei/index.html) | 一般財団法人医療情報システム開発センター（MEDIS-DC） | unknown（新着情報11/17更新。次回Ver.5.19の更新予定を掲載） | 0 |
| `info:medis-master-index` | [MEDIS 標準マスター総合サイト](https://www.medis.or.jp/4_hyojyun/medis-master/index.html) | 一般財団法人医療情報システム開発センター（MEDIS-DC） | unknown（取得時点。病名マスター2026.11.17更新、OID表2026.11.18更新の表示） | 0 |
| `info:meti-teikyou-gl-index` | [医療情報を取り扱う情報システム・サービスの提供事業者における安全管理ガイドライン（掲載ページ）](https://www.meti.go.jp/policy/mono_info_service/healthcare/teikyoujigyousyagl.html) | 経済産業省 | 第2.0版（令和7年3月28日改定）掲載時点 | 0 |
| `info:meti-teikyou-gl-v2` | [医療情報を取り扱う情報システム・サービスの提供事業者における安全管理ガイドライン 第2.0版](https://www.meti.go.jp/policy/mono_info_service/healthcare/01gl_20250328_rev1.pdf) | 経済産業省・総務省 | 第2.0版（令和2年8月策定、令和7年3月改定） | 0 |
| `info:mhlw-anzen-gl6-gaisetsu` | [医療情報システムの安全管理に関するガイドライン 第6.0版 概説編](https://www.mhlw.go.jp/content/10808000/001102570.pdf) | 厚生労働省 | 第6.0版（令和5年5月）※第7.0版で改定済みの旧版 | 0 |
| `info:mhlw-anzen-gl6-tsuchi` | [「医療情報システムの安全管理に関するガイドライン 第6.0版」の策定について（産情発0531第1号）](https://www.mhlw.go.jp/content/10808000/001506756.pdf) | 厚生労働省（大臣官房医薬産業振興・医療情報審議官） | 令和5年5月31日 | 0 |
| `info:mhlw-anzen-gl6-unyo` | [医療情報システムの安全管理に関するガイドライン 第6.0版 システム運用編](https://www.mhlw.go.jp/content/10808000/001582980.pdf) | 厚生労働省 | 第6.0版（令和5年5月）※旧版 | 0 |
| `info:mhlw-anzen-gl7-hoshu` | [医療情報システムの安全管理に関するガイドライン 第7.0版 保守委託機関編](https://www.mhlw.go.jp/content/10808000/001716297.pdf) | 厚生労働省 | 第7.0版（掲載表記に日付なし。本文に「令和8年5月時点」の記述） | 0 |
| `info:mhlw-anzen-gl7-index` | [医療情報システムの安全管理に関するガイドライン 第7.0版（令和8年6月）（掲載ページ）](https://www.mhlw.go.jp/stf/shingi/0000516275_00006.html) | 厚生労働省 | 第7.0版（令和8年6月）／Q&A（令和8年9月）掲載時点 | 0 |
| `info:mhlw-anzen-gl7-tsuchi` | [「医療情報システムの安全管理に関するガイドライン第7.0版」の策定について（産情発0629第1号）](https://www.mhlw.go.jp/content/10808000/001716656.pdf) | 厚生労働省（大臣官房医薬産業振興・医療情報審議官） | 令和8年6月29日 | 0 |
| `info:mhlw-ebunsho-shiko-kaisei-h28` | [「民間事業者等が行う書面の保存等における情報通信の技術の利用に関する法律等の施行等について」の一部改正について](https://www.mhlw.go.jp/web/t_doc?dataId=00tc4206&dataType=1&pageNo=1) | 厚生労働省（厚生労働省法令等データベース） | 平成28年3月31日 医政発0331第30号・薬生発0331第10号・保発0331第26号・政社発0331第1号 | 0 |
| `info:mhlw-hozonbasho-kaisei-h17` | [「診療録等の保存を行う場所について」の一部改正について〔医療法〕（医政発第0331010号・保発第0331006号）](https://www.mhlw.go.jp/web/t_doc?dataId=00tb2664&dataType=1&pageNo=1) | 厚生労働省（厚生労働省法令等データベース） | 平成17年3月31日 | 0 |
| `info:mhlw-hozonbasho-kaisei-h22` | [「診療録等の保存を行う場所について」の一部改正について（医政発0201第2号・保発0201第1号）](https://www.mhlw.go.jp/web/t_doc?dataId=00tb5838&dataType=1&pageNo=1) | 厚生労働省（厚生労働省法令等データベース） | 平成22年2月1日 | 0 |
| `info:mhlw-hs-standards-h22` | [保健医療情報分野の標準規格として認めるべき規格について（医政発0331第1号）](https://www.mhlw.go.jp/bunya/iryou/johoka/dl/02.pdf) | 厚生労働省医政局長 | 平成22年3月31日 | 0 |
| `info:mhlw-iryojohoka-suishin-houshin-gaiyou` | [医療情報化推進方針の概要について](https://www.mhlw.go.jp/content/12600000/001754267.pdf) | 厚生労働省（政策統括官付医療情報基盤担当参事官室） | unknown（令和8年10月の方針策定時の概要資料） | 0 |
| `info:mhlw-iryoudx` | [医療DXについて](https://www.mhlw.go.jp/stf/iryoudx.html) | 厚生労働省 | 更新日: 2026年10月1日 | 0 |
| `info:mhlw-kojinjoho-guideline-index` | [厚生労働分野における個人情報の適切な取扱いのためのガイドライン等（掲載ページ）](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000027272.html) | 厚生労働省 | ガイダンス令和8年4月1日最終改正・Q&A令和8年4月1日改正の掲載時点 | 0 |
| `info:mhlw-online-shikaku-dekirukoto` | [オンライン資格確認導入でできること（これから開設を予定している医療機関・薬局の皆様へ）](https://www.mhlw.go.jp/content/10200000/000912435.pdf) | 厚生労働省 | 令和5年4月 | 0 |
| `info:mhlw-online-shinryo-kaitei-tsuchi` | [「オンライン診療の適切な実施に関する指針」の改訂について（医政発0402第3号）](https://www.mhlw.go.jp/content/001685698.pdf) | 厚生労働省医政局長 | 令和8年4月2日 | 0 |
| `info:mhlw-online-shinryo-shishin-gaiyou` | [オンライン診療の適切な実施に関する指針の概要](https://www.mhlw.go.jp/content/001686034.pdf) | 厚生労働省 | 令和8年4月改訂時点（令和4年1月・令和5年3月・令和8年4月の改訂概要を収載） | 0 |
| `info:mhlw-shinryojoho-kaisei-r05` | [「診療情報の提供等に関する指針」の一部改正について（医政発0125第7号）](https://www.pref.kanagawa.jp/documents/86844/shinryojouhouteikyoshishin.pdf) | 厚生労働省医政局長（神奈川県ウェブサイト掲載の写し） | 令和5年1月25日 | 0 |
| `info:mhlw-shinryojoho-shuchi-h30` | [診療情報の提供等に関する指針について（周知）（医政医発0720第2号）](https://www.mhlw.go.jp/web/t_doc?dataId=00tc3511&dataType=1&pageNo=1) | 厚生労働省医政局医事課長通知（厚生労働省法令等データベース） | 平成30年7月20日 | 0 |
| `info:mhlw-shinryojoho-teikyo-shishin-h15-original` | [診療情報の提供等に関する指針（策定時の本文）](https://www.mhlw.go.jp/shingi/2004/06/s0623-15m.html) | 厚生労働省 | 平成15年9月策定時の本文（改正前。2004年6月の審議会資料として掲載） | 0 |
| `info:ppc-iryoukaigo-guidance-taishou-r0804` | [医療・介護関係事業者における個人情報の適切な取扱いのためのガイダンス 新旧対照表（令和8年4月）](https://www.ppc.go.jp/files/pdf/260401_iryoukaigo_taishouhyou.pdf) | 個人情報保護委員会・厚生労働省 | 令和8年4月改正 | 0 |

## 統計（人口動態・病院報告・統計理論等）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `stats:iryoshisetsu-byoinhokoku-r7-gaiyou` | [令和７(2025)年医療施設（動態）調査・病院報告の概況　調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/25/dl/01tyousa07.pdf) | 厚生労働省 | 2026-11-10 | 22 |
| `stats:jinkou-kakutei-r7-cho` | [令和７（2025）年人口動態統計（確定数）の概況　調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei25/dl/01_cho.pdf) | 厚生労働省 | 2026-09-30 | 22 |
| `stats:naruhodo-hukusu` | [なるほど統計学園「複数の変数の関係性を見る」](https://www.stat.go.jp/naruhodo/10_tokucho/hukusu.html) | 総務省統計局 | unknown | 22 |
| `stats:naruhodo-chirabari-jyokyu` | [なるほど統計学園「データの散らばりを見る」](https://www.stat.go.jp/naruhodo/10_tokucho/chirabari.html) | 総務省統計局 | unknown | 17 |
| `stats:naruhodo-chushin` | [なるほど統計学園「中心的な傾向を捉える」](https://www.stat.go.jp/naruhodo/5_tokucho/chushin.html) | 総務省統計局 | unknown | 17 |
| `stats:naruhodo-kentei` | [なるほど統計学園「統計的推定と統計的仮説検定」](https://www.stat.go.jp/naruhodo/11_tokusei/kentei.html) | 総務省統計局 | unknown | 17 |
| `stats:kanja-chosa-r5-gaiyou` | [令和５年(2023)患者調査の概況　調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/kanja/23/dl/gaiyou.pdf) | 厚生労働省 | 2024-12-20 | 16 |
| `stats:kokumin-iryohi-r6-kekka` | [令和６(2024)年度 国民医療費の概況　結果の概要](https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06kekka.pdf) | 厚生労働省 | 2026-10-30 | 15 |
| `stats:jinkou-chosa-gaiyo-yougo` | [人口動態調査 調査の概要（用語の解説・利用上の注意）](https://www.mhlw.go.jp/toukei/list/81-1b.html) | 厚生労働省 | unknown | 12 |
| `stats:kokumin-iryohi-r6-hani` | [令和６(2024)年度 国民医療費の概況　国民医療費の範囲と推計方法の概要](https://www.mhlw.go.jp/toukei/saikin/hw/k-iryohi/24/dl/R06gaiyou.pdf) | 厚生労働省 | 2026-10-30 | 12 |
| `stats:kani-seimeihyo-r7-teigi` | [令和７(2025)年簡易生命表の概況　参考資料１ 生命表諸関数の定義](https://www.mhlw.go.jp/toukei/saikin/hw/life/life25/dl/life25-08.pdf) | 厚生労働省 | 2026-07-24 | 11 |
| `stats:nist-two-sample-t-test` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.3. Two-Sample t -Test for Equal Means](https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 11 |
| `stats:naruhodo-chirabari-shokyu` | [なるほど統計学園「データの散らばりを捉える」](https://www.stat.go.jp/naruhodo/5_tokucho/chirabari.html) | 総務省統計局 | unknown | 10 |
| `stats:naruhodo-suisoku` | [なるほど統計学園「推測統計」](https://www.stat.go.jp/naruhodo/11_tokusei/suisoku.html) | 総務省統計局 | unknown | 8 |
| `stats:nist-measures-of-scale` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.6. Measures of Scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 8 |
| `stats:ganjoho-hyouzyunkasibouhi` | [がん統計の用語集「標準化死亡比」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/hyouzyunkasibouhi.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 7 |
| `stats:jinkou-kakutei-r7-gaikyou` | [令和７（2025）年人口動態統計（確定数）の概況（概況PDF）](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei25/dl/05_gaikyouR07.pdf) | 厚生労働省 | 2026-09-30 | 7 |
| `stats:mhlw-tokei-yougo-rr-or` | [有効性・安全性に関する統計用語集](https://www.mhlw.go.jp/www1/houdou/1106/h0602-3_c_15.html) | 厚生労働省（旧厚生省） | 1998-11-30 | 7 |
| `stats:datastart-hyohon-chushutsu` | [Data StaRt EBPM活用塾 ゼミナール編（２）2-1-2 標本抽出の諸方法](https://www.stat.go.jp/dstart/point/seminar/02/2-1-2.html) | 総務省統計局（統計データ利活用センター） | unknown | 6 |
| `stats:datastart-hyohon-gosa` | [Data StaRt EBPM活用塾 ゼミナール編（２）2-1-3 標本誤差の計算](https://www.stat.go.jp/dstart/point/seminar/02/2-1-3.html) | 総務省統計局（統計データ利活用センター） | unknown | 6 |
| `stats:kani-seimeihyo-r7-about` | [令和７(2025)年簡易生命表の概況　令和７(2025)年簡易生命表について](https://www.mhlw.go.jp/toukei/saikin/hw/life/life25/dl/life25-01.pdf) | 厚生労働省 | 2026-07-24 | 6 |
| `stats:nenrei-chosei-shibouritsu-r2-pref` | [令和５年度人口動態統計特殊報告 令和２年都道府県別年齢調整死亡率の概況「年齢調整死亡率について」](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/other/20sibou/dl/00.pdf) | 厚生労働省 | 2023-12-01 | 6 |
| `stats:nist-statistical-tests` | [NIST/SEMATECH e-Handbook of Statistical Methods, 7.1.3. What are statistical tests?](https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 6 |
| `stats:env-soutai-kiyo-risk` | [放射線による健康影響等に関する統一的な基礎資料（令和７年度版）第3章 放射線による健康影響 スライド3.4 リスク（相対リスクと寄与リスク）](https://www.env.go.jp/chemi/rhm/current/attach/slide-03-04.pdf) | 環境省 | 令和７年度版 | 5 |
| `stats:kanja-chosa-r5-gaikyou` | [令和５年(2023)患者調査の概況（概況版）](https://www.mhlw.go.jp/toukei/saikin/hw/kanja/23/dl/kanjya.pdf) | 厚生労働省 | 2024-12-20 | 5 |
| `stats:mhlw-kenshin-process-shihyo` | [第37回がん検診のあり方に関する検討会 資料3-2「がん検診事業の評価について」](https://www.mhlw.go.jp/content/10901000/001046964.pdf) | 厚生労働省（がん検診事業の評価に関する研究班 国立がん研究センター 高橋宏和） | 2023-01-30 | 5 |
| `stats:naruhodo-yougo-sa` | [なるほど統計学園「１３ 統計用語辞典（さ行）」](https://www.stat.go.jp/naruhodo/13_yougo/sa-gyo.html) | 総務省統計局 | unknown | 5 |
| `stats:ganjoho-nenreityouseisibouritu` | [がん統計の用語集「年齢調整死亡率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreityouseisibouritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2024-07-10 | 4 |
| `stats:kokumin-seikatsu-r7-yougo` | [2025（令和７）年 国民生活基礎調査の概況　用語の説明](https://www.mhlw.go.jp/toukei/saikin/hw/k-tyosa/k-tyosa25/dl/07.pdf) | 厚生労働省 | 2026-07-15 | 4 |
| `stats:naruhodo-hakohige` | [なるほど統計学園「箱ひげ図」](https://www.stat.go.jp/naruhodo/4_graph/shokyu/hakohige.html) | 総務省統計局 | unknown | 4 |
| `stats:naruhodo-histogram` | [なるほど統計学園「ヒストグラム」](https://www.stat.go.jp/naruhodo/4_graph/shokyu/histogram.html) | 総務省統計局 | unknown | 4 |
| `stats:nist-measures-of-location` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.1. Measures of Location](https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 4 |
| `stats:ganjoho-emuaihi` | [がん統計の用語集「MI比」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/emuaihi.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 3 |
| `stats:ganjoho-kapuranmaiyahou` | [がん統計の用語集「Kaplan-Meier法」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kapuranmaiyahou.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 3 |
| `stats:hokenjo-shikuchoson-smr-h30-r4` | [平成30年～令和４年人口動態保健所・市区町村別統計の概況「２ 死亡」](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/other/hoken24/dl/death.pdf) | 厚生労働省 | 2024-04-19 | 3 |
| `stats:jinkou-kakutei-r6-tfr` | [合計特殊出生率について（令和６年（2024）人口動態統計（確定数）の概況 参考資料）](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/dl/18_tfrR06.pdf) | 厚生労働省 | 2025-09-16 | 3 |
| `stats:kokumin-seikatsu-r7-gaiyou` | [2025（令和７）年 国民生活基礎調査の概況　調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/k-tyosa/k-tyosa25/dl/01.pdf) | 厚生労働省 | 2026-07-15 | 3 |
| `stats:kokumin-seikatsu-r7-kenko` | [2025（令和７）年 国民生活基礎調査の概況　Ⅲ 世帯員の健康状況](https://www.mhlw.go.jp/toukei/saikin/hw/k-tyosa/k-tyosa25/dl/04.pdf) | 厚生労働省 | 2026-07-15 | 3 |
| `stats:mhlw-kenshin-kando-tokuido` | [第34回がん検診のあり方に関する検討会 資料1-3「レセプト情報による新規がん診断判定ロジックの妥当性研究と職域における新プロセス指標（感度、特異度、精検受診率、がん有病割合）測定」](https://www.mhlw.go.jp/content/10901000/000892488.pdf) | 厚生労働省（厚生労働科学研究班 祖父江友孝・小川俊夫） | 2022-02-04 | 3 |
| `stats:naruhodo-yougo-a` | [なるほど統計学園「１３ 統計用語辞典（あ行）」](https://www.stat.go.jp/naruhodo/13_yougo/a-gyo.html) | 総務省統計局 | unknown | 3 |
| `stats:naruhodo-zensu` | [なるほど統計学園「全数調査・標本調査」](https://www.stat.go.jp/naruhodo/7_shurui/zensu.html) | 総務省統計局 | unknown | 3 |
| `stats:ganjoho-rikanritu` | [がん統計の用語集「罹患率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/rikanritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 2 |
| `stats:ganjoho-yuubyouritu` | [がん統計の用語集「有病率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuubyouritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 2 |
| `stats:jinkou-houkokusho-r6` | [令和６年（2024）人口動態統計（報告書）全体版](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/houkoku24/dl/all.pdf) | 厚生労働省 | 2026-03-26 | 2 |
| `stats:nist-confidence-limits-mean` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.2. Confidence Limits for the Mean](https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 2 |
| `stats:nist-normal-distribution` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.6.6.1. Normal Distribution](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 2 |
| `stats:ganjoho-dexisienu` | [がん統計の用語集「DCN」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/dexisienu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 1 |
| `stats:ganjoho-dexisio` | [がん統計の用語集「DCO」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/dexisio.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 1 |
| `stats:ganjoho-kijunjinko` | [がん統計の用語集「基準人口」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kijunjinko.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2024-07-10 | 1 |
| `stats:ganjoho-nenreityouseirikanritu` | [がん統計の用語集「年齢調整罹患率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreityouseirikanritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2024-07-10 | 1 |
| `stats:ganjoho-sosibouritu` | [がん統計の用語集「粗死亡率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sosibouritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 1 |
| `stats:ganjoho-soutaiseizonritu` | [がん統計の用語集「相対生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/soutaiseizonritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 1 |
| `stats:ganjoho-timeiritu` | [がん統計の用語集「致命率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/timeiritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 1 |
| `stats:kani-seimeihyo-r7-gaikyou` | [令和７(2025)年簡易生命表の概況（概況版）](https://www.mhlw.go.jp/toukei/saikin/hw/life/life25/dl/life25-15.pdf) | 厚生労働省 | 2026-07-24 | 1 |
| `stats:naruhodo-sanpu` | [なるほど統計学園「散布図」](https://www.stat.go.jp/naruhodo/9_graph/jyokyu/sanpu.html) | 総務省統計局 | unknown | 1 |
| `stats:naruhodo-yougo-ha` | [なるほど統計学園「１３ 統計用語辞典（は行）」](https://www.stat.go.jp/naruhodo/13_yougo/ha-gyo.html) | 総務省統計局 | unknown | 1 |
| `stats:naruhodo-yougo-ka` | [なるほど統計学園「１３ 統計用語辞典（か行）」](https://www.stat.go.jp/naruhodo/13_yougo/ka-gyo.html) | 総務省統計局 | unknown | 1 |
| `stats:naruhodo-yougo-ma` | [なるほど統計学園「１３ 統計用語辞典（ま行）」](https://www.stat.go.jp/naruhodo/13_yougo/ma-gyo.html) | 総務省統計局 | unknown | 1 |
| `stats:nist-critical-values-p-values` | [NIST/SEMATECH e-Handbook of Statistical Methods, 7.1.3.1. Critical values and p values](https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 1 |
| `stats:nist-test-vs-confidence-interval` | [NIST/SEMATECH e-Handbook of Statistical Methods, 7.1.5. What is the relationship between a test and a confidence interval?](https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 1 |
| `stats:ganjoho-geninbetuseizonritu` | [がん統計の用語集「原因別生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/geninbetuseizonritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-gonensoutaiseizonritu` | [がん統計の用語集「5年相対生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/gonensoutaiseizonritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-hyouzyunkarikanhi` | [がん統計の用語集「標準化罹患比」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/hyouzyunkarikanhi.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-junseizonritsu` | [がん統計の用語集「純生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/junseizonritsu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2021-07-01 | 0 |
| `stats:ganjoho-nenreikaikyuubeturikanritu` | [がん統計の用語集「年齢階級別罹患率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreikaikyuubeturikanritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-piriodohou` | [がん統計の用語集「ピリオド法」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/piriodohou.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-ruisekirikanrisuku` | [がん統計の用語集「累積罹患リスク」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekirikanrisuku.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-ruisekisibourisuku` | [がん統計の用語集「累積死亡リスク」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekisibourisuku.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-seizonritu` | [がん統計の用語集「生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/seizonritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-sibouritu` | [がん統計の用語集「死亡率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sibouritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-sorikanritu` | [がん統計の用語集「粗罹患率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sorikanritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-tyuutoutikirirei` | [がん統計の用語集「中途打ち切り例」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tyuutoutikirirei.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-yuubyousya` | [がん統計の用語集「有病者数」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuubyousya.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-zixtusokuseizonritu` | [がん統計の用語集「実測生存率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zixtusokuseizonritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:ganjoho-zyuryouritu` | [がん統計の用語集「受療率」](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zyuryouritu.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 2018-01-26 | 0 |
| `stats:iryoshisetsu-byoinhokoku-r7-gaikyou` | [令和７(2025)年医療施設（動態）調査・病院報告の概況（概況版）](https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/25/dl/11gaikyou07.pdf) | 厚生労働省 | 2026-11-10 | 0 |
| `stats:jinkou-geppo-nenkei-r7-gaikyou` | [令和７(2025)年人口動態統計月報年計（概数）の概況](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/geppo/nengai25/dl/gaikyouR7.pdf) | 厚生労働省 | 2026-06-03 | 0 |
| `stats:jinkou-kakutei-r6-cho` | [令和６年（2024）人口動態統計（確定数）の概況　調査の概要](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/dl/01_cho.pdf) | 厚生労働省 | 2025-09-16 | 0 |
| `stats:jinkou-kakutei-r6-gaikyou` | [令和６年（2024）人口動態統計（確定数）の概況（概況PDF）](https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/dl/15_gaikyouR06.pdf) | 厚生労働省 | 2025-09-16 | 0 |
| `stats:naruhodo-sonota` | [なるほど統計学園「その他のデータ分析手法」](https://www.stat.go.jp/naruhodo/10_tokucho/sonota.html) | 総務省統計局 | unknown | 0 |
| `stats:naruhodo-yougo-ta` | [なるほど統計学園「１３ 統計用語辞典（た行）」](https://www.stat.go.jp/naruhodo/13_yougo/ta-gyo.html) | 総務省統計局 | unknown | 0 |
| `stats:nist-confidence-intervals` | [NIST/SEMATECH e-Handbook of Statistical Methods, 7.1.4. What are confidence intervals?](https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 0 |
| `stats:nist-skewness-kurtosis` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.11. Measures of Skewness and Kurtosis](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm) | NIST/SEMATECH (National Institute of Standards and Technology) | unknown | 0 |

## がん登録・死亡診断書

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `cancer:shibou-manual-r08` | [令和8年度版 死亡診断書（死体検案書）記入マニュアル（付録 出生証明書及び死産証書（死胎検案書）記入マニュアル）](https://www.mhlw.go.jp/toukei/manual/dl/manual_r08.pdf) | 厚生労働省 医政局／政策統括官（統計・情報システム管理、労使関係担当） | 令和8年度版（表紙。掲載頁 https://www.mhlw.go.jp/toukei/manual/ の表題も同じ。PDF内に「二校」「令和7年2月20日発行」「ICDのABC 令和7年度版」等の校正・旧版由来の表記が残存） | 46 |
| `cancer:hcr-standard-format-2016` | [がん診療連携拠点病院等 院内がん登録 標準登録様式 2016年版](https://ganjoho.jp/med_pro/cancer_control/can_reg/registration_hospital/pdf/2016manual.pdf) | 国立がん研究センター がん対策研究所 がん登録センター | 2026-07-27版（掲載一覧の日付・PDF作成日。表紙の改訂履歴の最終=2026-04-01、各頁「第1版 更新日2026/4」） | 32 |
| `cancer:zenkoku-todokede-manual-2026` | [全国がん登録 届出マニュアル 2026（ダウンロード版）](https://www.mhlw.go.jp/content/001728039.pdf) | 厚生労働省／国立研究開発法人国立がん研究センター | 2026年版（2026-04-01付事務連絡で改訂、がん情報サービス掲載2026-04-07・更新2026-05-18） | 17 |
| `cancer:mhlw-hcr-guideline` | [院内がん登録の実施に係る指針（平成27年厚生労働省告示第470号）](https://www.mhlw.go.jp/content/0000108673.pdf) | 厚生労働省 | 2015-12-15告示、2016-01-01適用 | 14 |
| `cancer:operations-manual-v2` | [病院等におけるがん登録運用マニュアル 第2版](https://ganjoho.jp/med_pro/cancer_control/can_reg/pdf/hcr_operationsmanual_vol.2.pdf) | 国立がん研究センター がん対策研究所 がん登録センター | 第2版 2026-08-31（表紙）の修正版（PDF作成2026-10-14、2026-10-19掲載） | 6 |
| `cancer:glossary-hyouzyunkasibouhi` | [がん統計の用語集：標準化死亡比](https://ganjoho.jp/reg_stat/statistics/qa_words/word/hyouzyunkasibouhi.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 3 |
| `cancer:glossary-innaigantouroku` | [がん統計の用語集：院内がん登録](https://ganjoho.jp/reg_stat/statistics/qa_words/word/innaigantouroku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 3 |
| `cancer:glossary-yuaisisitexienuemubunrui` | [がん統計の用語集：UICC TNM分類](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuaisisitexienuemubunrui.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 3 |
| `cancer:glossary-kapuranmaiyahou` | [がん統計の用語集：Kaplan-Meier法](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kapuranmaiyahou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 2 |
| `cancer:glossary-kijunjinko` | [がん統計の用語集：基準人口](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kijunjinko.html) | 国立がん研究センター がん情報サービス（がん統計） | 2024-07-10（更新・確認日） | 2 |
| `cancer:glossary-mv` | [がん統計の用語集：MV割合（%）](https://ganjoho.jp/reg_stat/statistics/qa_words/word/mv.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 2 |
| `cancer:glossary-piriodohou` | [がん統計の用語集：ピリオド法](https://ganjoho.jp/reg_stat/statistics/qa_words/word/piriodohou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 2 |
| `cancer:glossary-soutaiseizonritu` | [がん統計の用語集：相対生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/soutaiseizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 2 |
| `cancer:glossary-tiikigantouroku` | [がん統計の用語集：地域がん登録](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tiikigantouroku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 2 |
| `cancer:glossary-zenkokugantouroku` | [がん統計の用語集：全国がん登録](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zenkokugantouroku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 2 |
| `cancer:glossary-dexisienu` | [がん統計の用語集：DCN](https://ganjoho.jp/reg_stat/statistics/qa_words/word/dexisienu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-dexisio` | [がん統計の用語集：DCO](https://ganjoho.jp/reg_stat/statistics/qa_words/word/dexisio.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-gantoriatukaikiyaku` | [がん統計の用語集：がん取扱い規約](https://ganjoho.jp/reg_stat/statistics/qa_words/word/gantoriatukaikiyaku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-geninbetuseizonritu` | [がん統計の用語集：原因別生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/geninbetuseizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-junseizonritsu` | [がん統計の用語集：純生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/junseizonritsu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 1 |
| `cancer:glossary-kokusaisippeibunruisyuyougaku` | [がん統計の用語集：国際疾病分類-腫瘍学［ICD-O］](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kokusaisippeibunruisyuyougaku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-nenreityouseirikanritu` | [がん統計の用語集：年齢調整罹患率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreityouseirikanritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2024-07-10（更新・確認日） | 1 |
| `cancer:glossary-rikanritu` | [がん統計の用語集：罹患率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/rikanritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-sabaibaseizonritu` | [がん統計の用語集：サバイバー生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sabaibaseizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-sibouritu` | [がん統計の用語集：死亡率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sibouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-tajugan` | [がん統計の用語集：多重がん](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tajugan.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-tyuutoutikirirei` | [がん統計の用語集：中途打ち切り例](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tyuutoutikirirei.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-yuubyouritu` | [がん統計の用語集：有病率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuubyouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:glossary-zixtusokuseizonritu` | [がん統計の用語集：実測生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zixtusokuseizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 1 |
| `cancer:mhlw-gan-toroku` | [がん登録（厚生労働省 政策ページ）](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/gan/gan_toroku.html) | 厚生労働省 | unknown（頁に更新日の記載なし。掲載資料の最新日付=令和8年7月31日） | 1 |
| `cancer:mhlw-incidence-2023-report` | [令和5年 全国がん登録 罹患数・率 報告（Cancer Incidence of Japan 2023）](https://www.mhlw.go.jp/content/001727987.pdf) | 厚生労働省 健康・生活衛生局 がん・疾病対策課 | 2023年診断症例（2026-01-14公表） | 1 |
| `cancer:ganjoho-registry-overview` | [がん登録（制度やサービスを知る）](https://ganjoho.jp/public/institution/registry/index.html) | 国立がん研究センター がん情報サービス（一般の方へ） | 2026-06-26（更新・確認日） | 0 |
| `cancer:ganjoho-statistics-qa` | [がん統計に関するＱ＆Ａ](https://ganjoho.jp/reg_stat/statistics/qa_words/statistics_qa.html) | 国立がん研究センター がん情報サービス（がん統計） | 2025-06-20（更新・確認日） | 0 |
| `cancer:glossary-emuaihi` | [がん統計の用語集：MI比](https://ganjoho.jp/reg_stat/statistics/qa_words/word/emuaihi.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-gansinryourenkeikyotenbyouin` | [がん統計の用語集：がん診療連携拠点病院](https://ganjoho.jp/reg_stat/statistics/qa_words/word/gansinryourenkeikyotenbyouin.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-gonensoutaiseizonritu` | [がん統計の用語集：5年相対生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/gonensoutaiseizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-hyouzyunkarikanhi` | [がん統計の用語集：標準化罹患比](https://ganjoho.jp/reg_stat/statistics/qa_words/word/hyouzyunkarikanhi.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-kintenka` | [がん統計の用語集：（がん医療の）均てん化](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kintenka.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-kohotoseizonrituhyou` | [がん統計の用語集：コホート生存率表](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kohotoseizonrituhyou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-kokusaisippeibunrui` | [がん統計の用語集：国際疾病分類［ICD］](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kokusaisippeibunrui.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-kokuseityousazinkou` | [がん統計の用語集：国勢調査人口](https://ganjoho.jp/reg_stat/statistics/qa_words/word/kokuseityousazinkou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-mcij` | [がん統計の用語集：MCIJ](https://ganjoho.jp/reg_stat/statistics/qa_words/word/mcij.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 0 |
| `cancer:glossary-nenreikaikyuu` | [がん統計の用語集：年齢階級](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreikaikyuu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-nenreikaikyuubeturikanritu` | [がん統計の用語集：年齢階級別罹患率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreikaikyuubeturikanritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-nenreikaikyuubetusibouritu` | [がん統計の用語集：年齢階級別死亡率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreikaikyuubetusibouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-nenreityouseisibouritu` | [がん統計の用語集：年齢調整死亡率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nenreityouseisibouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2024-07-10（更新・確認日） | 0 |
| `cancer:glossary-nijigan` | [がん統計の用語集：二次がん](https://ganjoho.jp/reg_stat/statistics/qa_words/word/nijigan.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 0 |
| `cancer:glossary-rikansuu` | [がん統計の用語集：罹患数](https://ganjoho.jp/reg_stat/statistics/qa_words/word/rikansuu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-ruisekirikanrisuku` | [がん統計の用語集：累積罹患リスク](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekirikanrisuku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-ruisekirikanritu` | [がん統計の用語集：累積罹患率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekirikanritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-ruisekisibourisuku` | [がん統計の用語集：累積死亡リスク](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekisibourisuku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-ruisekisibouritu` | [がん統計の用語集：累積死亡率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/ruisekisibouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-seizonritu` | [がん統計の用語集：生存率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/seizonritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-shintendo` | [がん統計の用語集：進展度](https://ganjoho.jp/reg_stat/statistics/qa_words/word/shintendo.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-sibousuu` | [がん統計の用語集：死亡数](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sibousuu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-sorikanritu` | [がん統計の用語集：粗罹患率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sorikanritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-sosibouritu` | [がん統計の用語集：粗死亡率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sosibouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-souzinkou` | [がん統計の用語集：総人口](https://ganjoho.jp/reg_stat/statistics/qa_words/word/souzinkou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-suikeizinkou` | [がん統計の用語集：推計人口](https://ganjoho.jp/reg_stat/statistics/qa_words/word/suikeizinkou.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-sutezi` | [がん統計の用語集：ステージ](https://ganjoho.jp/reg_stat/statistics/qa_words/word/sutezi.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-syuyougobui` | [がん統計の用語集：主要５部位](https://ganjoho.jp/reg_stat/statistics/qa_words/word/syuyougobui.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-tahatugan` | [がん統計の用語集：多発がん](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tahatugan.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-timeiritu` | [がん統計の用語集：致命率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/timeiritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-tsuisekichosa` | [がん統計の用語集：追跡調査](https://ganjoho.jp/reg_stat/statistics/qa_words/word/tsuisekichosa.html) | 国立がん研究センター がん情報サービス（がん統計） | 2021-07-01（更新・確認日） | 0 |
| `cancer:glossary-yuaisisi` | [がん統計の用語集：UICC [国際対がん連合]](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuaisisi.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-yuubyousya` | [がん統計の用語集：有病者数](https://ganjoho.jp/reg_stat/statistics/qa_words/word/yuubyousya.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-zenkokuganrikansuikei` | [がん統計の用語集：全国がん罹患推計](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zenkokuganrikansuikei.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-zenkokuzoukibetugantouroku` | [がん統計の用語集：全国臓器別がん登録](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zenkokuzoukibetugantouroku.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-zinkoudoutaitoukei` | [がん統計の用語集：人口動態統計](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zinkoudoutaitoukei.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-zyouhinaigan` | [がん統計の用語集：上皮内がん](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zyouhinaigan.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:glossary-zyuryouritu` | [がん統計の用語集：受療率](https://ganjoho.jp/reg_stat/statistics/qa_words/word/zyuryouritu.html) | 国立がん研究センター がん情報サービス（がん統計） | 2018-01-26（更新・確認日） | 0 |
| `cancer:hcr-extent-tnm-table` | [進展度，UICC TNM分類対応表（72部位，UICC第8版準拠）](https://ganjoho.jp/med_pro/cancer_control/can_reg/registration_hospital/pdf/toroku09.pdf) | 国立がん研究センター がん登録センター | 2022-07-25更新 | 0 |
| `cancer:hcr-standard-format-2016-changes` | [がん診療連携拠点病院等院内がん登録 標準登録様式 2016年版 修正履歴](https://ganjoho.jp/med_pro/cancer_control/can_reg/registration_hospital/pdf/2016_shusei.pdf) | 国立がん研究センター がん対策研究所 がん登録センター | 2026-07-27（最新の修正日） | 0 |
| `cancer:kyoto-todokede-koumoku` | [病院等向け全国がん登録研修 ４，届出項目](https://www.pref.kyoto.jp/gan/documents/4todokedekoumoku.pdf) | 京都府（研修資料。スライドに「国立がん研究センターがん登録センター」の表記） | 2025-10-07（PDF作成日） | 0 |
| `cancer:mhlw-death-certificate-faq` | [死亡診断書（死体検案書）について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/sibousinndannsyo.html) | 厚生労働省 | unknown（令和8年版記入マニュアル掲載時点） | 0 |
| `cancer:mhlw-death-info-form-notice` | [がん登録等の推進に関する法律に基づく死亡者情報票の作成について（統発1124第1号・健発1124第2号）](https://www.mhlw.go.jp/content/0000107017.pdf) | 厚生労働省（大臣官房統計情報部長・健康局長） | 2015-11-24 | 0 |
| `cancer:mhlw-gantoroku-law-summary` | [がん登録等の推進に関する法律の概要](https://www.mhlw.go.jp/content/0000096155.pdf) | 厚生労働省 | unknown（平成25年法律第111号の概要図） | 0 |
| `cancer:mhlw-survival-2018-report` | [平成30年 全国がん登録 5年生存率 報告（Cancer Survival of Japan 2018）](https://www.mhlw.go.jp/content/10900000/001654996.pdf) | 厚生労働省 健康・生活衛生局 がん・疾病対策課 | 2018年診断症例（2026-02-13公表） | 0 |
| `cancer:shibou-form` | [死亡診断書（死体検案書）（医師法施行規則第4号書式）](https://www.mhlw.go.jp/toukei/manual/dl/manual_r040225.pdf) | 厚生労働省 | unknown（ファイル名 manual_r040225） | 0 |

## 診療情報管理の実務

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `him:jhim-gyomu-shishin-2026` | [診療情報管理士業務指針 2026](https://jhim-e.com/pdf/2026/guideline2026.pdf) | 日本診療情報管理学会（倫理委員会） | 2026年8月改訂（2026年版。学会サイト公開は2026年9月。初版2011年、改訂2018・2021・2024年） | 75 |
| `him:jhim-discharge-summary-guidance-2019` | [退院サマリー作成に関するガイダンス](https://jhim-e.com/pdf/guidance.pdf) | 退院時要約等の診療記録に関する標準化推進合同委員会（日本医療情報学会・日本診療情報管理学会） | 2019年9月25日 | 58 |
| `him:jhim-kiroku-shishin-2024` | [診療情報の記録指針 2024](https://jhim-e.com/pdf/data2024/recording_guide2024.pdf) | 日本診療情報管理学会 | 2024年8月（2024年版。2007年「診療録記載指針」→2017年改題→2021年版→2024年版。学会サイトで現行版として掲載） | 35 |
| `him:kobeu-shinryoroku-manual-2023` | [診療録記載マニュアル（2023年7月改訂）](https://www.med.kobe-u.ac.jp/gakumu/gakunai/ccs3/1file/shinryoroku_manual1.pdf) | 神戸大学医学部附属病院 診療録センター | 2023年7月改訂（2023-07-12） | 18 |
| `him:mhlw-ihatsu-0330010-h19` | [良質な医療を提供する体制の確立を図るための医療法等の一部を改正する法律の一部の施行について（平成19年3月30日医政発第0330010号）](https://www.mhlw.go.jp/web/t_doc?dataId=00tb3561&dataType=1) | 厚生労働省医政局長（厚生労働省法令等データベース掲載） | 平成19年3月30日（2007-03-30）。法令等データベース掲載版で、後の改正の反映状況は未確認 | 10 |
| `him:jhim-update-summary-guidance-2024` | [随時サマリー（update summary）作成のためのガイダンス](https://jhim-e.com/pdf/update_summary_guidance.pdf) | 退院時要約等の診療記録に関する標準化推進合同委員会（日本医療情報学会・日本診療情報管理学会） | 2024年3月11日 | 8 |
| `him:jcqhc-ippan2-3rdg-v3` | [病院機能評価 機能種別版評価項目 3rdG:Ver.3.0 評価項目一覧（主な変更点） 一般病院２](https://www.jq-hyouka.jcqhc.or.jp/wp-content/uploads/2023/04/9984aa7918471999e9556187c27f40a9.pdf) | 公益財団法人日本医療機能評価機構 | 2022年12月15日版（3rdG:Ver.3.0、2023年4月運用開始。2026-11-24時点の機構サイトで現行版として掲載） | 6 |
| `him:tohoku-shinryoroku-kisai-2023` | [診療録の記載について～保険診療における診療録の適切な記載方法～（保険診療と個別指導（医科） 参考資料 第2回）](https://kouseikyoku.mhlw.go.jp/tohoku/news/000269416.pdf) | 厚生労働省東北厚生局 | 2023年3月24日（シリーズ第2回の初版は2021年4月1日。本文中の安全管理ガイドラインは第5.2版を参照） | 6 |
| `him:jhim-ethics-2019` | [日本診療情報管理学会倫理綱領2019](https://jhim-e.com/ethics/ethics2019) | 日本診療情報管理学会 | 2019 | 3 |
| `him:jhim-oath-2019` | [診療情報管理士の誓い（2019年版）](https://jhim-e.com/ethics/oath) | 日本診療情報管理学会 | 2019年版 | 3 |
| `him:jha-faq-other` | [FAQ【その他】（診療情報管理士の資格と関係団体）](https://jha-e.jp/front-pages/view/95) | 一般社団法人日本病院会 | unknown | 0 |
| `him:jha-him-toha` | [診療情報管理士とは（日本病院会 診療情報管理士通信教育 トップページ）](https://jha-e.jp/) | 一般社団法人日本病院会 | 2026年（本文の表記は「2026年現在」、募集要項欄は「2026年11月現在」） | 0 |
| `him:jhim-about` | [日本診療情報管理学会とは（学会概要）](https://jhim-e.com/about) | 日本診療情報管理学会 | unknown | 0 |
| `him:jhim-saigai-shinryo-kiroku-2018` | [災害診療記録2018 報告書](https://jhim-e.com/pdf/2018/2018kiroku_doc_v3.pdf) | 災害時の診療録のあり方に関する合同委員会（日本診療情報管理学会のサイトに掲載） | 2018年11月（報告書の表記。掲載ファイルはv3で、2019年3月に一部更新） | 0 |
| `him:jhim-shibou-shomei-kenshui` | [臨床研修指定病院における死亡診断書署名について](https://jhim-e.com/pdf/120309_shibou_shomei.pdf) | 日本診療情報管理学会（厚生労働省医政局医事課の回答を周知） | unknown（本文に日付なし。ファイル名とPDF作成日は2012-03-09） | 0 |
| `him:mhlw-r8-yoshiki17-shinryoroku-kanri` | [様式17 診療録管理体制加算の施設基準に係る届出書添付書類（令和8年度診療報酬改定）](https://kouseikyoku.mhlw.go.jp/shikoku/r8-k17.pdf) | 厚生労働省 四国厚生支局（届出様式の掲載） | 令和8年度改定（PDF作成2026-03-06） | 0 |

## 監査・生成の途中で追加した資料（x-audit-G2-S04-SAF）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-audit-G2-S04-SAF:jikocho-sekou-tsuchi-h27-raw` | [地域における医療及び介護の総合的な確保を推進するための関係法律の整備等に関する法律の一部の施行（医療事故調査制度）について（医政発0508第1号）](https://www.mhlw.go.jp/content/10800000/001732075.pdf) | 厚生労働省 | 平成27年5月8日 | 1 |

## 監査・生成の途中で追加した資料（x-audit-G3-S02-ORG）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-audit-G3-S02-ORG:mhlw-keieikanri-h15` | [医療機関の経営安定化に資する経営管理手法に関する調査研究 報告書（平成15年度 厚生労働省医政局委託 医療施設経営安定化推進事業）](https://www.mhlw.go.jp/topics/bukyoku/isei/igyou/igyoukeiei/antika1502.pdf) | 厚生労働省医政局（委託先：ＵＦＪ総合研究所） | 平成16年3月 | 13 |

## 監査・生成の途中で追加した資料（x-gen-G2-S02-MGT）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G2-S02-MGT:keiei-kanri-shihyou-r04` | [令和５年度 厚生労働省医政局委託 医療施設経営安定化推進事業 令和４年度 病院経営管理指標（報告書本編）](https://www.mhlw.go.jp/content/10800000/001252707.pdf) | 厚生労働省（委託先 有限責任 あずさ監査法人） | 令和６年３月（令和４年度決算データ） | 44 |

## 監査・生成の途中で追加した資料（x-gen-G3-S02-ACC）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G3-S02-ACC:byouin-kaikei-jyunsoku-h16` | [病院会計準則の改正について（医政発第0819001号）別添 病院会計準則［改正版］](https://www.mhlw.go.jp/topics/bukyoku/isei/igyou/igyoukeiei/tuchi/jyunsoku/jyunsoku01.pdf) | 厚生労働省医政局 | 平成16年8月19日通知（平成16年8月改正版。2026年11月時点で厚生労働省サイトに掲載） | 28 |

## 監査・生成の途中で追加した資料（x-gen-G3-S02-ORG）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G3-S02-ORG:jnet21-swot-Q0910` | [事業計画の立て方をわかりやすく教えてください。（J-Net21 経営課題解決Q&A：外部環境・内部環境とSWOT分析）](https://j-net21.smrj.go.jp/solution/qa/vision/Q0910.html) | 独立行政法人中小企業基盤整備機構（J-Net21） | 2026-11 取得時点のWeb掲載 | 5 |
| `x-gen-G3-S02-ORG:jnet21-bsc-Q0176` | [業績連動型の給与体系を導入する際の注意点について教えてください。（J-Net21 経営課題解決Q&A：バランススコアカードの4つの視点）](https://j-net21.smrj.go.jp/solution/qa/labor/Q0176.html) | 独立行政法人中小企業基盤整備機構（J-Net21） | 2026-11 取得時点のWeb掲載 | 4 |
| `x-gen-G3-S02-ORG:jnet21-swot-manga` | [マンガでわかる「SWOT分析」（補助金活用ナビ）](https://j-net21.smrj.go.jp/special/mangadewakaru/01.html) | 独立行政法人中小企業基盤整備機構（J-Net21） | 2026-11 取得時点のWeb掲載 | 4 |

## 監査・生成の途中で追加した資料（x-gen-G5-S03-FEE）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S03-FEE:seikyu-meirei` | [療養の給付及び公費負担医療に関する費用の請求に関する命令（昭和五十一年厚生省令第三十六号）](https://laws.e-gov.go.jp/law/351M50000100036) | e-Gov法令検索（デジタル庁） | 2026-11 e-Gov現行法令（版の施行日 2024-04-01） | 3 |

## 監査・生成の途中で追加した資料（x-gen-G5-S03-INS）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S03-INS:hakusho-h24-1-3` | [平成24年版厚生労働白書 第1部第3章 日本の社会保障の仕組み](https://www.mhlw.go.jp/wp/hakusyo/kousei/12/dl/1-03.pdf) | 厚生労働省 | 平成24年版（2012年） | 12 |

## 監査・生成の途中で追加した資料（x-gen-G5-S05-HIS）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S05-HIS:mhlw-grand-design-h13` | [保健医療分野の情報化にむけてのグランドデザイン（最終提言）](https://www.mhlw.go.jp/shingi/0112/s1226-1a.html) | 厚生労働省（保健医療情報システム検討会） | 平成13年12月26日 | 4 |
| `x-gen-G5-S05-HIS:mhlw-denkaru-fukyu` | [電子カルテシステム等の普及状況の推移](https://www.mhlw.go.jp/content/10800000/000938782.pdf) | 厚生労働省 | 医療施設調査（平成23年〜令和5年） | 3 |

## 監査・生成の途中で追加した資料（x-gen-G5-S05-NET）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S05-NET:mext-joho1-ch3` | [高等学校情報科「情報Ⅰ」教員研修用教材（本編）第3章 コンピュータとプログラミング](https://www.mext.go.jp/content/20200722-mxt_jogai02-100013300_005.pdf) | 文部科学省 | 令和2年（2020年）7月掲載 | 4 |

## 監査・生成の途中で追加した資料（x-gen-G5-S06-CEN）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S06-CEN:nist-dataplot-cv` | [NIST Dataplot Reference Manual: COEFFICIENT OF VARIATION](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/coefvari.htm) | National Institute of Standards and Technology (NIST) | ページ記載の更新日時点（取得 2026-11-26） | 9 |

## 監査・生成の途中で追加した資料（x-gen-G5-S06-PRB）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G5-S06-PRB:nist-binomial` | [NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.6.6.18. Binomial Distribution](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm) | U.S. National Institute of Standards and Technology (NIST) | NIST/SEMATECH e-Handbook（Web掲載版） | 5 |

## 監査・生成の途中で追加した資料（x-gen-G6-S02-ADV）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G6-S02-ADV:iryou-koukoku-gl-r08` | [医業若しくは歯科医業又は病院若しくは診療所に関する広告等に関する指針（医療広告等ガイドライン）](https://www.mhlw.go.jp/content/001683594.pdf) | 厚生労働省 | 令和8年3月30日最終改正 | 15 |

## 監査・生成の途中で追加した資料（x-gen-G6-S04-ADV）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G6-S04-ADV:who-psc-jpn` | [WHO患者安全カリキュラムガイド：多職種版（日本語版。原典 WHO Patient Safety Curriculum Guide: Multi-professional Edition 2011）](https://iris.who.int/bitstream/handle/10665/44641/9789241501958_jpn.pdf) | 世界保健機関（WHO）／日本語版翻訳 東京医科大学医学教育学・医療安全管理学 | 原典2011年版の日本語版（WHO IRIS掲載PDF） | 47 |

## 監査・生成の途中で追加した資料（x-gen-G7-S05-BAS）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G7-S05-BAS:mext-joho1-ch2` | [高等学校情報科「情報Ⅰ」教員研修用教材（本編）第2章 コミュニケーションと情報デザイン](https://www.mext.go.jp/content/20200928-mxt_jogai01-100013300_001.pdf) | 文部科学省 | 令和2年（2020年）9月掲載 | 7 |

## 監査・生成の途中で追加した資料（x-gen-G8-S01-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S01-K1:gcp-shourei` | [医薬品の臨床試験の実施の基準に関する省令（GCP省令、平成九年厚生省令第二十八号）](https://laws.e-gov.go.jp/law/409M50000100028) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（API v1で取得） | 3 |
| `x-gen-G8-S01-K1:eiyoushi-hou` | [栄養士法（昭和二十二年法律第二百四十五号）](https://laws.e-gov.go.jp/law/322AC0000000245) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（API v1で取得） | 1 |
| `x-gen-G8-S01-K1:gengochoukakushi-hou` | [言語聴覚士法（平成九年法律第百三十二号）](https://laws.e-gov.go.jp/law/409AC0000000132) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（API v1で取得） | 1 |
| `x-gen-G8-S01-K1:rinshoukougakugishi-hou` | [臨床工学技士法（昭和六十二年法律第六十号）](https://laws.e-gov.go.jp/law/362AC0000000060) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（API v1で取得） | 1 |

## 監査・生成の途中で追加した資料（x-gen-G8-S02-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S02-K1:kimoto-cs-cd-goodman` | [企業戦略としてのCS/CD活用に関する一考察（木元正和、目白大学短期大学部研究紀要 第57号）](https://mejiro.repo.nii.ac.jp/record/1763/files/MUC_57_15.pdf) | 目白大学（学術リポジトリ） | 2021-03 | 3 |
| `x-gen-G8-S02-K1:kondo-service-quality-2000` | [サービス品質の評価について（近藤隆雄、経営・情報研究 No.4, 2000）](https://tama.repo.nii.ac.jp/record/45/files/200000400020.pdf) | 多摩大学（学術リポジトリ） | 2000 | 3 |
| `x-gen-G8-S02-K1:mhlw-msw-shishin-r08` | [医療ソーシャルワーカー業務指針の全部改正について（令和8年3月13日 医政発0313第4号）](https://www.mhlw.go.jp/content/10800000/001673455.pdf) | 厚生労働省医政局 | 2026-03-13 | 3 |
| `x-gen-G8-S02-K1:naikakufu-bcp-gl-r05` | [事業継続ガイドライン－あらゆる危機的事象を乗り越えるための戦略と対応－（令和5年3月）](https://www.bousai.go.jp/kyoiku/kigyou/pdf/guideline202303.pdf) | 内閣府（防災担当） | 2023-03 | 3 |
| `x-gen-G8-S02-K1:ishizuka-barnard-2007` | [バーナード組織論への違和感（石塚浩、文教大学大学院情報学研究科 ITニュースレター Vol.3 No.2, 2007）](https://www.bunkyo.ac.jp/faculty/gs-info/wp-content/uploads/200702-1.pdf) | 文教大学大学院情報学研究科 | 2007 | 2 |
| `x-gen-G8-S02-K1:jna-cn` | [認定看護師（Certified Nurse）とは（資格認定制度）](https://www.nurse.or.jp/nursing/qualification/vision/cn/index.html) | 公益社団法人日本看護協会 | 2026-11 | 1 |
| `x-gen-G8-S02-K1:jna-cna` | [認定看護管理者（Certified Nurse Administrator）とは（資格認定制度）](https://www.nurse.or.jp/nursing/qualification/vision/cna.html) | 公益社団法人日本看護協会 | 2026-11 | 1 |
| `x-gen-G8-S02-K1:jna-qualification` | [資格認定制度（専門看護師・認定看護師・認定看護管理者）](https://www.nurse.or.jp/nursing/qualification/) | 公益社団法人日本看護協会 | 2026-11 | 1 |
| `x-gen-G8-S02-K1:jna-cns` | [専門看護師（Certified Nurse Specialist）とは（資格認定制度）](https://www.nurse.or.jp/nursing/qualification/vision/cns/index.html) | 公益社団法人日本看護協会 | 2026-11 | 0 |

## 監査・生成の途中で追加した資料（x-gen-G8-S03-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S03-K1:nintei-shourei` | [要介護認定等に係る介護認定審査会による審査及び判定の基準等に関する省令（平成十一年厚生省令第五十八号）](https://laws.e-gov.go.jp/law/411M50000100058) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（版の施行日 2006-04-01） | 7 |
| `x-gen-G8-S03-K1:hpdx-totujyu` | [突合点検・縦覧点検ー医療機関・薬局の皆様ー](https://www.hpdx.or.jp/smph/shinryohoshu/tenken/totujyu_01.html) | 医療情報基盤・診療報酬審査支払機構 | 最終更新日 2024年6月12日（機構名は2026年10月以降の表記） | 3 |
| `x-gen-G8-S03-K1:kyoukai-guide2512` | [協会けんぽ ガイドブック 2025年12月版（総合版）](https://www.kyoukaikenpo.or.jp/assets/00_sogo_all2512.pdf) | 全国健康保険協会 | 2025年12月版 | 1 |

## 監査・生成の途中で追加した資料（x-gen-G8-S04-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S04-K1:niph-kikikanri-genron` | [危機管理原論（特集：医療安全の新たな展望―総論―）長谷川友紀](https://www.niph.go.jp/journal/data/51-3/200251030006.pdf) | 国立保健医療科学院（保健医療科学 51巻3号） | 2002年（保健医療科学 第51巻第3号） | 5 |
| `x-gen-G8-S04-K1:niph-anzenkanri-soshiki` | [安全管理からみた院内組織とその機能（特集：医療安全の新たな展望―総論―）相馬孝博](https://www.niph.go.jp/journal/data/51-3/200251030007.pdf) | 国立保健医療科学院（保健医療科学 51巻3号） | 2002年（保健医療科学 第51巻第3号） | 3 |

## 監査・生成の途中で追加した資料（x-gen-G8-S04-K2）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S04-K2:saikousai-h070609` | [最高裁判所第二小法廷 平成7年6月9日判決（平成4(オ)200 損害賠償、民集49巻6号1499頁）全文](https://www.courts.go.jp/assets/hanrei/hanrei-pdf-57057.pdf) | 最高裁判所（裁判所ウェブサイト 裁判例検索） | 平成7年6月9日判決 | 3 |
| `x-gen-G8-S04-K2:courts-iji-toukei-r0706` | [医事関係訴訟に関する統計（平成11年〜令和6年。令和6年は速報値）](https://www.courts.go.jp/saikosai/vc-files/saikosai/250630-iji-toukei.pdf) | 最高裁判所 | 令和7年6月公表（令和6年までの数値、令和6年は速報値） | 2 |
| `x-gen-G8-S04-K2:mhlw-s0627-jikokensu` | [医療事故報告の件数（厚生労働省 審議会資料、平成19年6月27日）](https://www.mhlw.go.jp/shingi/2007/06/dl/s0627-6d_0022.pdf) | 厚生労働省 | 平成19年6月（厚生労働科学研究「医療事故の全国的発生頻度に関する研究」平成17年度総括研究報告書〈主任研究者 堺秀人〉の要約を含む） | 1 |

## 監査・生成の途中で追加した資料（x-gen-G8-S05-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S05-K1:mhlw-it-hyoukakei-h21` | [病院におけるＩＴ導入に関する評価系（平成21年3月 厚生労働省）](https://www.mhlw.go.jp/shingi/2010/01/dl/s0125-8m.pdf) | 厚生労働省 | 平成21年3月（審議会資料「参考４」として平成22年1月掲載） | 8 |

## 監査・生成の途中で追加した資料（x-gen-G8-S06-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S06-K1:nist-dataplot-fisher` | [NIST Dataplot Reference Manual: FISHER EXACT TEST](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/fishexac.htm) | National Institute of Standards and Technology (NIST) | 2026-12 取得時の掲載内容 | 5 |
| `x-gen-G8-S06-K1:naruhodo-graph-shurui` | [なるほど統計学園「グラフの種類」（初級編）](https://www.stat.go.jp/naruhodo/4_graph/graph.html) | 総務省統計局 | 2026-12 取得時の掲載内容 | 2 |
| `x-gen-G8-S06-K1:naruhodo-radar` | [なるほど統計学園「レーダーチャート」](https://www.stat.go.jp/naruhodo/9_graph/jyokyu/redar.html) | 総務省統計局 | 2026-12 取得時の掲載内容 | 2 |
| `x-gen-G8-S06-K1:naruhodo-oresen` | [なるほど統計学園「折れ線グラフ」](https://www.stat.go.jp/naruhodo/4_graph/shokyu/oresen-graph.html) | 総務省統計局 | 2026-12 取得時の掲載内容 | 1 |
| `x-gen-G8-S06-K1:nist-dataplot-t-test` | [NIST Dataplot Reference Manual: T TEST](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/t_test.htm) | National Institute of Standards and Technology (NIST) | 2026-12 取得時の掲載内容 | 1 |

## 監査・生成の途中で追加した資料（x-gen-G8-S07-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S07-K1:hokudai-byoshokaitensu` | [北海道大学病院 病院機能指標 69-1 病床回転数（一般病床）](https://www.huhp.hokudai.ac.jp/wp-content/uploads/2026/04/69-1.pdf) | 北海道大学病院 | 令和６年度実績（2026年4月掲載） | 3 |
| `x-gen-G8-S07-K1:jha-qip-shibou-taiin` | [日本病院会 QIプロジェクト 指標定義「死亡退院患者率」](https://www.hospital.or.jp/qipro/pointer/file/1677214134.pdf) | 一般社団法人日本病院会 | 20210518版 | 2 |
| `x-gen-G8-S07-K1:jyuryo-chosa-gaiyo` | [受療行動調査 調査の概要](https://www.mhlw.go.jp/toukei/list/34-17a.html) | 厚生労働省 | 令和８年調査の案内を含む（2026年12月取得） | 2 |

## 監査・生成の途中で追加した資料（x-gen-G8-S08-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S08-K1:law-botai-hogo` | [母体保護法](https://laws.e-gov.go.jp/law/323AC0100000156) | e-Gov法令検索（デジタル庁） | 2026-12 e-Gov現行法令（版の施行日 2025-06-01） | 3 |
| `x-gen-G8-S08-K1:oecd-privacy-1980-soumu` | [プライバシー保護と個人データの国際流通についてのガイドラインに関するOECD理事会勧告（1980年9月）（仮訳）](https://www.soumu.go.jp/main_content/000196320.pdf) | 総務省（掲載資料 参考資料6-2） | 1980年9月 OECD理事会勧告（総務省掲載の仮訳） | 2 |
| `x-gen-G8-S08-K1:jna-kango-kiroku-shishin-2018` | [看護記録に関する指針](https://www.nurse.or.jp/nursing/home/publication/pdf/guideline/nursing_record.pdf) | 公益社団法人日本看護協会 | 平成30年5月（2018年） | 1 |

## 監査・生成の途中で追加した資料（x-gen-G8-S09-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S09-K1:byoinjoho-shukeijoken-r08` | [令和8年度 病院情報の公表の集計条件等について](https://www01.prrism.com/dpc/2026/byoinjoho/08shukeijoken.pdf) | DPC調査事務局（「病院情報の公表」に関する資料。厚生労働省「2026年度 DPCの評価・検証等に係る調査 実施説明資料」で参照先として示されたページに掲載） | 令和8年度（2026年8月14日掲載。集計対象：令和7年6月1日〜令和8年5月31日の退院患者） | 7 |

## 監査・生成の途中で追加した資料（x-gen-G8-S10-K1）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-gen-G8-S10-K1:byoinjoho-shukei-r07` | [令和７年度 病院情報の公表の集計条件等について](https://www01.prrism.com/dpc/2025/byoinjoho/07shukeijoken.pdf) | DPC調査事務局（厚生労働省DPC調査の「病院情報の公表」に関する資料） | 令和７年度（2025年8月25日掲載） | 2 |
| `x-gen-G8-S10-K1:dpc-taiin-r06-sanko2` | [令和６年度退院患者調査 参考資料２ 集計条件について](https://www.mhlw.go.jp/content/12404000/001682707.pdf) | 厚生労働省 | 令和６年度調査 | 2 |
| `x-gen-G8-S10-K1:dpc-taiin-r06-kekka` | [令和６年度DPCの評価・検証等に係る調査「退院患者調査」の結果報告について](https://www.mhlw.go.jp/stf/shingi2/newpage_00203.html) | 厚生労働省 | 令和６年度調査（データ差替え 令和８年６月30日） | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L01a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L01a:jma-lisbon` | [患者の権利に関する世界医師会リスボン宣言（日本医師会訳）](https://www.med.or.jp/doctor/international/wma/lisbon.html) | 日本医師会 | 1981年採択・1995年改訂・2005年編集上修正・2015年再確認（日本医師会掲載訳） | 7 |
| `x-legacy-L01a:mhlw-team-iryou-h22` | [チーム医療の推進について（チーム医療の推進に関する検討会 報告書）](https://www.mhlw.go.jp/shingi/2010/03/dl/s0319-9a.pdf) | 厚生労働省 | 平成22年3月19日 | 5 |
| `x-legacy-L01a:jscp-about` | [学会概要（日本クリニカルパス学会）—クリニカルパスの定義（2026）](http://www.jscp.gr.jp/about.html) | 一般社団法人 日本クリニカルパス学会 | クリニカルパスの定義（2026）掲載時点 | 4 |
| `x-legacy-L01a:minds-glossary-2020` | [診療ガイドライン作成マニュアル2020 ver.3.0 重要用語集](https://minds.jcqhc.or.jp/docs/methods/cpg-development/minds-manual/pdf/glossary_manual_2020.pdf) | 公益財団法人 日本医療機能評価機構 EBM医療情報部（Minds） | 2020 ver.3.0 | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L01b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L01b:rinri-shishin-r0808` | [人を対象とする生命科学・医学系研究に関する倫理指針（令和８年８月27日一部改正）](https://www.mhlw.go.jp/content/001743409.pdf) | 文部科学省・厚生労働省・経済産業省 | 令和3年3月23日（令和8年8月27日一部改正） | 8 |
| `x-legacy-L01b:jnet21-sonekibunkiten` | [損益分岐点の計算方法と経営改善に向けた活用方法を教えてください。（ビジネスQ&A）](https://j-net21.smrj.go.jp/solution/qa/accounting/Q0240.html) | 独立行政法人中小企業基盤整備機構 J-Net21 | unknown（取得日 2026-11-24 時点の掲載） | 6 |
| `x-legacy-L01b:anzeninfo-heinrich` | [ハインリッヒの法則（1:29:300の法則）［安全衛生キーワード］](https://anzeninfo.mhlw.go.jp/yougo/yougo24_1.html) | 厚生労働省 職場のあんぜんサイト | unknown（取得日 2026-11-24 時点の掲載） | 4 |
| `x-legacy-L01b:chiiki-houkatsu-4jo` | [地域包括ケアシステムの５つの構成要素と「自助・互助・共助・公助」（地域包括ケア研究会報告書より）](https://www.mhlw.go.jp/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/dl/link1-3.pdf) | 厚生労働省 | 平成25年3月 | 4 |
| `x-legacy-L01b:ADR法` | [裁判外紛争解決手続の利用の促進に関する法律](https://laws.e-gov.go.jp/law/416AC0000000151) | e-Gov法令検索（デジタル庁） | 2025-10-01 | 2 |

## 監査・生成の途中で追加した資料（x-legacy-L02a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L02a:hakusho-h23-1-2` | [平成23年版厚生労働白書 第1部第2章 時代のニーズに対応した社会保障制度の発展を振り返る](https://www.mhlw.go.jp/wp/hakusyo/kousei/11/dl/01-02.pdf) | 厚生労働省 | 平成23年版（2011年） | 5 |
| `x-legacy-L02a:hakusho-r05-shiryo-02` | [令和5年版厚生労働白書 資料編 ２ 保健医療](https://www.mhlw.go.jp/wp/hakusyo/kousei/23-2/dl/02.pdf) | 厚生労働省 | 令和5年版（2024年作成、令和6年度診療報酬改定まで反映） | 4 |
| `x-legacy-L02a:mhlw-tokutei-kenshin` | [特定健診・特定保健指導について](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000161103.html) | 厚生労働省 | 2026年11月閲覧（2026年10月29日掲載のお知らせを含む） | 2 |

## 監査・生成の途中で追加した資料（x-legacy-L02b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L02b:nenkin-hifuyou-19-23` | [19歳以上23歳未満の方の被扶養者認定における年間収入要件が変わります](https://www.nenkin.go.jp/oshirase/taisetu/2025/202508/0819.html) | 日本年金機構 | 2025-08-19（ページ更新日。令和7年10月1日以降の扶養認定に適用） | 3 |

## 監査・生成の途中で追加した資料（x-legacy-L03）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L03:mhlw-iryoukeikaku-shiryou1-h25` | [医療計画について（資料１）](https://www.mhlw.go.jp/stf/shingi/2r98520000036ff1-att/2r98520000036fkg.pdf) | 厚生労働省 | 2013年6月28日作成の検討会資料（PDFタイトル「06.【資料１】130628 医療計画について」）。医療法改正の経緯（昭和23年〜平成18年）と平成25年度からの医療計画の記載事項 | 8 |
| `x-legacy-L03:mhlw-yakujiho-kaisei-h25-gaiyou` | [薬事法等の一部を改正する法律の概要（平成25年法律第84号）](https://www.mhlw.go.jp/file/06-Seisakujouhou-11120000-Iyakushokuhinkyoku/0000066816.pdf) | 厚生労働省 | 平成25年法律第84号の概要（施行期日 平成26年11月25日、公布日 平成25年11月27日。PDF作成 2014-11-28） | 6 |
| `x-legacy-L03:臨床研究法` | [臨床研究法](https://laws.e-gov.go.jp/law/429AC0000000016) | e-Gov法令検索（デジタル庁） | 2026-05-01 | 3 |
| `x-legacy-L03:高齢者虐待の防止、高齢者の養護者に対する支援等に関する法律` | [高齢者虐待の防止、高齢者の養護者に対する支援等に関する法律](https://laws.e-gov.go.jp/law/417AC1000000124) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 3 |
| `x-legacy-L03:児童虐待の防止等に関する法律` | [児童虐待の防止等に関する法律](https://laws.e-gov.go.jp/law/412AC1000000082) | e-Gov法令検索（デジタル庁） | 2026-10-01 | 2 |
| `x-legacy-L03:再生医療等の安全性の確保等に関する法律` | [再生医療等の安全性の確保等に関する法律](https://laws.e-gov.go.jp/law/425AC0000000085) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 2 |
| `x-legacy-L03:食品衛生法` | [食品衛生法](https://laws.e-gov.go.jp/law/322AC0000000233) | e-Gov法令検索（デジタル庁） | 2025-06-01 | 0 |

## 監査・生成の途中で追加した資料（x-legacy-L04a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L04a:msd-ja-dm` | [MSDマニュアル プロフェッショナル版「糖尿病」](https://www.msdmanuals.com/ja-jp/professional/10-内分泌疾患と代謝性疾患/糖尿病と糖代謝異常症/糖尿病) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年10月最終更新 | 8 |
| `x-legacy-L04a:medlineplus-appendixb` | [MedlinePlus Appendix B: Some Common Abbreviations](https://medlineplus.gov/appendixb.html) | U.S. National Library of Medicine (MedlinePlus) | MedlinePlus 2026-11取得時点 | 7 |
| `x-legacy-L04a:msd-ja-copd` | [MSDマニュアル プロフェッショナル版「慢性閉塞性肺疾患（COPD）」](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/慢性閉塞性肺疾患および関連疾患/慢性閉塞性肺疾患-copd) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年9月最終更新 | 5 |
| `x-legacy-L04a:medlineplus-appendixa` | [MedlinePlus Appendix A: Word Parts and What They Mean](https://medlineplus.gov/appendixa.html) | U.S. National Library of Medicine (MedlinePlus) | MedlinePlus 2026-11取得時点 | 3 |
| `x-legacy-L04a:ismp-error-prone-2024` | [ISMP List of Error-Prone Abbreviations, Symbols, and Dose Designations (2024)](https://online.ecri.org/hubfs/ISMP/Resources/ISMP_ErrorProneAbbreviation_List.pdf) | Institute for Safe Medication Practices (ISMP, ECRI) | ©2024 ISMP | 2 |
| `x-legacy-L04a:medlineplus-crp` | [C-reactive protein (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/003356.htm) | U.S. National Library of Medicine (MedlinePlus) | Review Date 1/28/2025 | 2 |
| `x-legacy-L04a:msd-ja-ami` | [MSDマニュアル プロフェッショナル版「急性心筋梗塞」](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/冠動脈疾患/急性心筋梗塞) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年7月最終更新 | 2 |
| `x-legacy-L04a:msd-ja-cabg` | [MSDマニュアル プロフェッショナル版「冠動脈バイパス術（CABG）」](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/冠動脈疾患/冠動脈バイパス術-cabg) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年2月最終更新 | 2 |
| `x-legacy-L04a:msd-ja-cpr` | [MSDマニュアル プロフェッショナル版「成人における心肺蘇生（CPR）」](https://www.msdmanuals.com/ja-jp/professional/21-救命医療/心停止と心肺蘇生-cpr/成人における心肺蘇生-cpr) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年6月最終更新 | 2 |
| `x-legacy-L04a:msd-ja-pet` | [MSDマニュアル プロフェッショナル版「PET」](https://www.msdmanuals.com/ja-jp/professional/24-その他のトピック/放射線学的検査の原則/pet) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年11月最終更新 | 2 |
| `x-legacy-L04a:msd-ja-staph` | [MSDマニュアル プロフェッショナル版「ブドウ球菌感染症」](https://www.msdmanuals.com/ja-jp/professional/13-感染性疾患/グラム陽性球菌/ブドウ球菌感染症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年6月最終更新 | 2 |
| `x-legacy-L04a:medlineplus-vitalsigns` | [Vital signs (MedlinePlus Medical Encyclopedia)](https://medlineplus.gov/ency/article/002341.htm) | U.S. National Library of Medicine (MedlinePlus) | Review Date 1/1/2025 | 1 |
| `x-legacy-L04a:msd-ja-hbimaging` | [MSDマニュアル プロフェッショナル版「肝臓および胆嚢の画像検査」](https://www.msdmanuals.com/ja-jp/professional/02-肝胆道疾患/肝胆道疾患の検査/肝臓および胆嚢の画像検査) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年8月最終更新 | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L04b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L04b:mp-appendixb` | [MedlinePlus Appendix B: Some common abbreviations](https://medlineplus.gov/appendixb.html) | U.S. National Library of Medicine (MedlinePlus) | 2026-11 閲覧時点 | 5 |
| `x-legacy-L04b:seer-abbrev` | [Common Abbreviations (All) ／ SEER Training](https://training.seer.cancer.gov/abstracting/additional/abbreviations/all.html) | National Cancer Institute (SEER Training Modules) | 2026-11 閲覧時点 | 4 |
| `x-legacy-L04b:shimane-fim` | [FIMによる評価マニュアル（益田保健所 地域リハビリテーション資料）](https://www.pref.shimane.lg.jp/medical/kenko/kikan/masuda_hoken/tiikiriha/ryouyouno-to.data/no2fimmamyuaru.doc) | 島根県（益田保健所） | 2008年（文書の最終保存日 2008-09-02） | 4 |
| `x-legacy-L04b:msd-ja-gas` | [MSDマニュアル プロフェッショナル版：ガス交換の測定](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/肺機能検査-pft-pulmonary-function-test/ガス交換の測定) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 3 |
| `x-legacy-L04b:msd-ja-acid` | [MSDマニュアル プロフェッショナル版：胃酸過多の治療薬](https://www.msdmanuals.com/ja-jp/professional/01-消化管疾患/胃炎および消化性潰瘍/胃酸過多の治療薬) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 2 |
| `x-legacy-L04b:msd-ja-antidep` | [MSDマニュアル プロフェッショナル版：うつ病の治療に用いられる薬剤](https://www.msdmanuals.com/ja-jp/professional/08-精神疾患/気分症/うつ病の治療に用いられる薬剤) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 2 |
| `x-legacy-L04b:msd-ja-hf` | [MSDマニュアル プロフェッショナル版：心不全](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/心不全/心不全) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 2 |
| `x-legacy-L04b:mp-abbrev2` | [MedlinePlus: Understanding Medical Words — Abbreviations (p.2)](https://medlineplus.gov/medwords/abbreviations2.html) | U.S. National Library of Medicine (MedlinePlus) | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:mp-ppi` | [MedlinePlus: Proton pump inhibitors](https://medlineplus.gov/ency/patientinstructions/000381.htm) | U.S. National Library of Medicine (MedlinePlus) | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-en-pci` | [MSD Manual Professional Edition: Percutaneous Coronary Interventions (PCI)](https://www.msdmanuals.com/professional/cardiovascular-disorders/coronary-artery-disease/percutaneous-coronary-interventions-pci) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-cabg` | [MSDマニュアル プロフェッショナル版：冠動脈バイパス術（CABG）](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/冠動脈疾患/冠動脈バイパス術-cabg) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-en` | [MSDマニュアル プロフェッショナル版：経腸栄養](https://www.msdmanuals.com/ja-jp/professional/09-栄養障害/栄養サポート/経腸栄養) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-icuintro` | [MSDマニュアル プロフェッショナル版：重篤（critically ill）患者へのアプローチに関する序論](https://www.msdmanuals.com/ja-jp/professional/21-救命医療/重篤-critically-ill-患者へのアプローチ/重篤-critically-ill-患者へのアプローチに関する序論) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-pain` | [MSDマニュアル プロフェッショナル版：疼痛の治療](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/疼痛/疼痛の治療) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-pci` | [MSDマニュアル プロフェッショナル版：経皮的冠動脈インターベンション（PCI）](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/冠動脈疾患/経皮的冠動脈インターベンション-pci) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-pn` | [MSDマニュアル プロフェッショナル版：静脈栄養（PN）](https://www.msdmanuals.com/ja-jp/professional/09-栄養障害/栄養サポート/静脈栄養-pn) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-pt` | [MSDマニュアル プロフェッショナル版：理学療法](https://www.msdmanuals.com/ja-jp/professional/24-その他のトピック/リハビリテーション/理学療法) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 1 |
| `x-legacy-L04b:msd-ja-dm` | [MSDマニュアル プロフェッショナル版：糖尿病](https://www.msdmanuals.com/ja-jp/professional/10-内分泌疾患と代謝性疾患/糖尿病と糖代謝異常症/糖尿病) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 0 |
| `x-legacy-L04b:msd-ja-icumon` | [MSDマニュアル プロフェッショナル版：集中治療が必要な患者のモニタリングおよび検査](https://www.msdmanuals.com/ja-jp/professional/21-救命医療/重篤-critically-ill-患者へのアプローチ/集中治療が必要な患者のモニタリングおよび検査) | MSD（Merck & Co.） | 2026-11 閲覧時点 | 0 |

## 監査・生成の途中で追加した資料（x-legacy-L05a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L05a:msd-af` | [MSDマニュアル プロフェッショナル版「心房細動」](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/不整脈の各論/心房細動) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年12月最終更新 | 3 |
| `x-legacy-L05a:msd-cirrhosis` | [MSDマニュアル プロフェッショナル版「肝硬変」](https://www.msdmanuals.com/ja-jp/professional/02-肝胆道疾患/線維化と肝硬変/肝硬変) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年1月最終更新 | 3 |
| `x-legacy-L05a:msd-hip-fracture` | [MSDマニュアル プロフェッショナル版「股関節骨折」](https://www.msdmanuals.com/ja-jp/professional/22-外傷と中毒/骨折/股関節骨折) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年7月最終更新 | 3 |
| `x-legacy-L05a:msd-ra` | [MSDマニュアル プロフェッショナル版「関節リウマチ（RA）」](https://www.msdmanuals.com/ja-jp/professional/06-筋骨格系疾患と結合組織疾患/関節疾患/関節リウマチ-ra) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年4月最終更新 | 3 |
| `x-legacy-L05a:msd-sah` | [MSDマニュアル プロフェッショナル版「くも膜下出血（SAH）」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/脳卒中/くも膜下出血-sah) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年7月最終更新 | 3 |
| `x-legacy-L05a:msd-shock` | [MSDマニュアル プロフェッショナル版「ショック」](https://www.msdmanuals.com/ja-jp/professional/21-救命医療/ショックおよび輸液蘇生/ショック) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年9月最終更新 | 3 |
| `x-legacy-L05a:msd-cap` | [MSDマニュアル プロフェッショナル版「市中肺炎」](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/肺炎/市中肺炎) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年1月最終更新 | 2 |
| `x-legacy-L05a:msd-ckd` | [MSDマニュアル プロフェッショナル版「慢性腎臓病」](https://www.msdmanuals.com/ja-jp/professional/03-泌尿器疾患/慢性腎臓病/慢性腎臓病) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月最終更新 | 2 |
| `x-legacy-L05a:msd-ischemic-stroke` | [MSDマニュアル プロフェッショナル版「虚血性脳卒中」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/脳卒中/虚血性脳卒中) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年5月最終更新 | 2 |
| `x-legacy-L05a:ganjoho-cervix-prevention` | [子宮頸がん 予防・検診（がん情報サービス 一般の方へ）](https://ganjoho.jp/public/cancer/cervix_uteri/prevention_screening.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 更新・確認日 2026年04月23日 | 1 |
| `x-legacy-L05a:ganjoho-liver-prevention` | [肝臓がん（肝細胞がん） 予防・検診（がん情報サービス 一般の方へ）](https://ganjoho.jp/public/cancer/liver/prevention_screening.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 更新・確認日 2026年08月21日 | 1 |
| `x-legacy-L05a:ganjoho-stomach-prevention` | [胃がん 予防・検診（がん情報サービス 一般の方へ）](https://ganjoho.jp/public/cancer/stomach/prevention_screening.html) | 国立研究開発法人国立がん研究センター（がん情報サービス） | 更新・確認日 2026年01月13日 | 1 |
| `x-legacy-L05a:msd-alzheimer` | [MSDマニュアル プロフェッショナル版「アルツハイマー病」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/せん妄および認知症/アルツハイマー病) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月最終更新 | 1 |
| `x-legacy-L05a:msd-hap` | [MSDマニュアル プロフェッショナル版「院内肺炎」](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/肺炎/院内肺炎) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年2月最終更新 | 1 |
| `x-legacy-L05a:msd-vascular-dementia` | [MSDマニュアル プロフェッショナル版「血管性認知障害・認知症」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/せん妄および認知症/血管性認知障害-認知症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月最終更新 | 1 |
| `x-legacy-L05a:msd-dementia` | [MSDマニュアル プロフェッショナル版「認知症」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/せん妄および認知症/認知症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月最終更新 | 0 |
| `x-legacy-L05a:msd-gastric-cancer` | [MSDマニュアル プロフェッショナル版「胃癌」](https://www.msdmanuals.com/ja-jp/professional/01-消化管疾患/消化管の腫瘍/胃癌) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年10月最終更新 | 0 |

## 監査・生成の途中で追加した資料（x-legacy-L05b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L05b:msd-epi` | [MSDマニュアル プロフェッショナル版「痙攣性疾患」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/痙攣性疾患/痙攣性疾患) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年1月レビュー・2024年10月最終更新 | 3 |
| `x-legacy-L05b:msd-pd` | [MSDマニュアル プロフェッショナル版「パーキンソン病」](https://www.msdmanuals.com/ja-jp/professional/07-神経疾患/運動障害疾患および小脳疾患/パーキンソン病) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年2月レビュー・2024年6月最終更新 | 3 |
| `x-legacy-L05b:msd-pe` | [MSDマニュアル プロフェッショナル版「肺塞栓症（PE）」](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/肺塞栓症-pe/肺塞栓症-pe) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年11月レビュー・最終更新 | 3 |
| `x-legacy-L05b:msd-sepsis` | [MSDマニュアル プロフェッショナル版「敗血症および敗血症性ショック」](https://www.msdmanuals.com/ja-jp/professional/21-救命医療/敗血症および敗血症性ショック/敗血症および敗血症性ショック) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年4月レビュー・2024年10月最終更新 | 3 |
| `x-legacy-L05b:msd-aml` | [MSDマニュアル プロフェッショナル版「急性骨髄性白血病（AML）」](https://www.msdmanuals.com/ja-jp/professional/11-血液学および腫瘍学/白血病/急性骨髄性白血病-aml) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年10月レビュー・2023年11月最終更新 | 2 |
| `x-legacy-L05b:msd-dvt` | [MSDマニュアル プロフェッショナル版「深部静脈血栓症（DVT）」](https://www.msdmanuals.com/ja-jp/professional/04-心血管疾患/末梢静脈疾患/深部静脈血栓症-dvt) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年12月レビュー・2024年1月最終更新 | 2 |
| `x-legacy-L05b:msd-hyperthy` | [MSDマニュアル プロフェッショナル版「甲状腺機能亢進症」](https://www.msdmanuals.com/ja-jp/professional/10-内分泌疾患と代謝性疾患/甲状腺疾患/甲状腺機能亢進症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年2月レビュー・2024年3月最終更新 | 2 |
| `x-legacy-L05b:msd-lymph` | [MSDマニュアル プロフェッショナル版「リンパ腫の概要」](https://www.msdmanuals.com/ja-jp/professional/11-血液学および腫瘍学/リンパ腫/リンパ腫の概要) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年3月レビュー・最終更新 | 2 |
| `x-legacy-L05b:msd-pu` | [MSDマニュアル プロフェッショナル版「褥瘡」](https://www.msdmanuals.com/ja-jp/professional/14-皮膚疾患/褥瘡-圧迫性損傷/褥瘡) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年9月レビュー・最終更新 | 2 |
| `x-legacy-L05b:msd-asthma` | [MSDマニュアル プロフェッショナル版「喘息」](https://www.msdmanuals.com/ja-jp/professional/05-肺疾患/喘息および関連疾患/喘息) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2022年3月レビュー・2024年9月最終更新 | 1 |
| `x-legacy-L05b:msd-bph` | [MSDマニュアル プロフェッショナル版「前立腺肥大症」](https://www.msdmanuals.com/ja-jp/professional/03-泌尿器疾患/良性前立腺疾患/前立腺肥大症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月レビュー・最終更新 | 1 |
| `x-legacy-L05b:msd-crc` | [MSDマニュアル プロフェッショナル版「大腸癌」](https://www.msdmanuals.com/ja-jp/professional/01-消化管疾患/消化管の腫瘍/大腸癌) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年10月レビュー・最終更新 | 1 |
| `x-legacy-L05b:msd-hcc` | [MSDマニュアル プロフェッショナル版「肝細胞癌」](https://www.msdmanuals.com/ja-jp/professional/02-肝胆道疾患/肝腫瘤および肉芽腫/肝細胞癌) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年5月レビュー | 1 |
| `x-legacy-L05b:msd-hypo` | [MSDマニュアル プロフェッショナル版「甲状腺機能低下症」](https://www.msdmanuals.com/ja-jp/professional/10-内分泌疾患と代謝性疾患/甲状腺疾患/甲状腺機能低下症) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年2月レビュー | 1 |
| `x-legacy-L05b:msd-panc` | [MSDマニュアル プロフェッショナル版「膵癌」](https://www.msdmanuals.com/ja-jp/professional/01-消化管疾患/消化管の腫瘍/膵癌) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2023年10月レビュー・2024年5月最終更新 | 1 |
| `x-legacy-L05b:msd-pca` | [MSDマニュアル プロフェッショナル版「前立腺癌」](https://www.msdmanuals.com/ja-jp/professional/03-泌尿器疾患/泌尿生殖器癌/前立腺癌) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2025年2月レビュー | 1 |
| `x-legacy-L05b:tyojyu-osteo-shindan` | [骨粗鬆症の診断（健康長寿ネット）](https://www.tyojyu.or.jp/net/byouki/kotsu-soshoushou/chiryo.html) | 公益財団法人長寿科学振興財団（健康長寿ネット） | 2019年6月11日更新 | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L06a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L06a:cdc-poe-l2s7` | [Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 2 Section 7: Measures of Spread](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson2/section7.html) | U.S. Centers for Disease Control and Prevention (CDC) | Third Edition（CDCアーカイブ掲載版） | 16 |
| `x-legacy-L06a:mhlw-edc-epi` | [内分泌かく乱化学物質の健康影響に関する検討会 中間報告書追補その２ 別冊（疫学研究の方法の解説を含む）](https://www.mhlw.go.jp/shingi/2005/03/dl/s0331-9b1.pdf) | 厚生労働省 | 平成17年3月31日 | 15 |
| `x-legacy-L06a:minds-glossary-2020` | [Minds診療ガイドライン作成マニュアル2020 ver.3.0 重要用語集](https://minds.jcqhc.or.jp/docs/methods/cpg-development/minds-manual/pdf/glossary_manual_2020.pdf) | 公益財団法人日本医療機能評価機構 EBM医療情報部（Minds） | 診療ガイドライン作成マニュアル2020 ver.3.0 | 14 |
| `x-legacy-L06a:msd-kensa` | [MSDマニュアル プロフェッショナル版「医学的検査および検査結果の理解」](https://www.msdmanuals.com/ja-jp/professional/24-その他のトピック/臨床的意思決定/医学的検査および検査結果の理解) | MSD（MSDマニュアル プロフェッショナル版 日本語） | 2024年7月レビュー・2024年11月最終更新 | 14 |
| `x-legacy-L06a:mhlw-ev-level` | [各疾患ガイドラインにおけるエビデンスレベルの記載等（食事摂取基準策定検討会 参考資料1）](https://www.mhlw.go.jp/content/10904750/001564280.pdf) | 厚生労働省 | 資料日付 H30.11.9（掲載された各ガイドラインの版による） | 3 |

## 監査・生成の途中で追加した資料（x-legacy-L06b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L06b:mext-joho1-ch4` | [高等学校情報科「情報Ⅰ」教員研修用教材（本編）第4章 情報通信ネットワークとデータの活用・巻末](https://www.mext.go.jp/content/20200722-mxt_jogai02-100013300_006.pdf) | 文部科学省 | 2020-07 | 48 |
| `x-legacy-L06b:cdc-ss1978-l3s2` | [Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3 Section 2: Morbidity Frequency Measures](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html) | U.S. Centers for Disease Control and Prevention (CDC) | 2012（第3版、CDCアーカイブ） | 8 |
| `x-legacy-L06b:minds-glossary-2020` | [Minds診療ガイドライン作成マニュアル2020 ver.3.0 用語集](https://minds.jcqhc.or.jp/docs/methods/cpg-development/minds-manual/pdf/glossary_manual_2020.pdf) | 公益財団法人日本医療機能評価機構 EBM医療情報部（Minds） | 2021-03（ver.3.0） | 7 |
| `x-legacy-L06b:mext-joho2-ch3a` | [高等学校情報科「情報Ⅱ」教員研修用教材（本編）第3章 情報とデータサイエンス 前半](https://www.mext.go.jp/content/20200702-mxt_jogai01-000007843_004.pdf) | 文部科学省 | 2020-07 | 4 |
| `x-legacy-L06b:jjh-64-796` | [医学における因果推論 第二部―交絡要因の選択とバイアスの整理および仮説の具体化に役立つDirected Acyclic Graph―（日本衛生学雑誌 64巻 796-805, 2009 総説）](https://www.jstage.jst.go.jp/article/jjh/64/4/64_4_796/_pdf) | 日本衛生学会（J-STAGE） | 2009-09 | 3 |
| `x-legacy-L06b:mhlw-s0331-9b1` | [内分泌かく乱化学物質の健康影響に関する検討会 中間報告書追補その２ 別冊](https://www.mhlw.go.jp/shingi/2005/03/dl/s0331-9b1.pdf) | 厚生労働省医薬食品局化学物質安全対策室 | 2005-03-31 | 2 |

## 監査・生成の途中で追加した資料（x-legacy-L07a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L07a:tokyo-jguide-jinkou` | [人口データ検索ガイド 人口構造・定義・統計調査の基礎概念及び分析方法について](https://www.toukei.metro.tokyo.lg.jp/jguide/js-index5.htm) | 東京都総務局統計部（東京都の統計） | 2026-11取得（ページ掲載版） | 11 |
| `x-legacy-L07a:kennet-heikinjumyou-kenkoujumyou` | [平均寿命と健康寿命（e-ヘルスネット 生活習慣病などの情報）](https://kennet.mhlw.go.jp/information/information/hale/h-01-002.html) | 厚生労働省 健康日本21アクション支援システム | 2025-02-17（最終更新日） | 3 |
| `x-legacy-L07a:mhlw-hasseidoukou-youkou` | [感染症発生動向調査事業実施要綱](https://www.mhlw.go.jp/content/10900000/001449523.pdf) | 厚生労働省 | 令和7年4月7日施行の一部改正まで反映 | 2 |
| `x-legacy-L07a:mhlw-kanja-tyousa-gaiyou` | [患者調査 調査の概要](https://www.mhlw.go.jp/toukei/list/10-20-tyousa_gaiyou.html) | 厚生労働省 | 2026-11取得（厚生労働統計一覧 掲載版） | 2 |

## 監査・生成の途中で追加した資料（x-legacy-L07b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L07b:jinsui-yougo` | [人口推計 用語の解説](https://www.stat.go.jp/data/jinsui/7.html) | 総務省統計局 | unknown（2026-11-25取得時点の掲載内容） | 4 |
| `x-legacy-L07b:hyogo-jinko-pyramid` | [人口ピラミッド（参考：人口ピラミッドの類型）](https://web.pref.hyogo.lg.jp/kk11/jinkou-tochitoukei/jinkoupiramiddo.html) | 兵庫県 | unknown（2026-11-25取得時点の掲載内容。例示は2020年10月1日等） | 3 |
| `x-legacy-L07b:kansenshou-kisoku` | [感染症の予防及び感染症の患者に対する医療に関する法律施行規則](https://laws.e-gov.go.jp/law/410M50000100099) | 厚生労働省（e-Gov法令検索） | 2026-11 e-Gov現行法令（法令API v1 取得 2026-11-25） | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L08）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L08:kwtan-pomr-1981` | [POMRの実際（中島行正・草信正志・上田智・武田好子・山神英子）川崎医療短期大学紀要 第1号 pp.115-129](https://kwtan.repo.nii.ac.jp/record/640/files/kwjckiyo_1_pp115-130_1981.pdf) | 川崎医療短期大学（川崎医療短期大学紀要。川崎医療短期大学学術リポジトリ掲載） | 1981年度（第1号、1982-03-31発行。ファイル名は1981） | 16 |
| `x-legacy-L08:mhlw-grants-hl7-allergy` | [厚生労働科学研究 研究報告書（課題番号201325030B）分冊0006「電子情報としてのアレルギー情報」（HL7の説明を含む）](https://mhlw-grants.niph.go.jp/system/files/2013/134011/201325030B_upload/201325030B0006.pdf) | 厚生労働科学研究成果データベース（国立保健医療科学院） | 平成25（2013）年度 研究報告書 | 2 |
| `x-legacy-L08:ncd-about` | [代表理事ごあいさつ（NCDについて）](https://www.ncd.or.jp/about/) | 一般社団法人 National Clinical Database | unknown（本文の最新データ表記は2024年4月現在） | 1 |
| `x-legacy-L08:ncd-business` | [事業概要（NCDについて）](https://www.ncd.or.jp/about/business.html) | 一般社団法人 National Clinical Database | unknown（取得時点の掲載内容） | 1 |

## 監査・生成の途中で追加した資料（x-legacy-L11b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L11b:jcog-recist11-ja` | [固形がんの治療効果判定のための新ガイドライン（RECISTガイドライン）改訂版 version 1.1 日本語訳JCOG版 ver.1.0](https://jcog.jp/assets/RECISTv11J_20100810.pdf) | JCOG（日本臨床腫瘍研究グループ）／厚生労働省がん研究助成金研究班 | 2010-06-14 JCOG運営委員会承認（RECIST v1.1, Eur J Cancer 2009の日本語訳） | 3 |
| `x-legacy-L11b:mhlw-gan-kenshin-shishin-r0810` | [がん予防重点健康教育及びがん検診実施のための指針（令和8年10月7日一部改正）](https://www.mhlw.go.jp/content/10900000/001757420.pdf) | 厚生労働省 | 令和8年10月7日一部改正 | 3 |

## 監査・生成の途中で追加した資料（x-legacy-L12a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L12a:soumu-h18-hakusho-iryou-it` | [平成18年版 情報通信白書 第2章第5節3 1 医療分野におけるICTの活用](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h18/html/i2531000.html) | 総務省 | 平成18年（2006年）版。導入率等の数値は当時のもので用いない。用語の説明のみ使用 | 2 |

## 監査・生成の途中で追加した資料（x-legacy-L12b）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-legacy-L12b:jami-jadite` | [医療情報技師育成部会（医療情報技師・上級医療情報技師・検定試験の案内）](https://www.hcit.or.jp/) | 一般社団法人日本医療情報学会 | 取得時点（2026-11。旧 URL www.jami.jp/jadite/ は 404。学会トップページからの移転先で同文を 2026-12-06 に確認） | 2 |
| `x-legacy-L12b:mhlw-ai-ishihou17-h30` | [人工知能（AI）を用いた診断、治療等の支援を行うプログラムの利用と医師法第17条の規定との関係について（医政医発1219第1号）](https://www.mhlw.go.jp/content/10601000/000468150.pdf) | 厚生労働省医政局医事課 | 平成30年12月19日 | 2 |

## 監査・生成の途中で追加した資料（x-reaudit-legacy-L04a）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-reaudit-legacy-L04a:umin-echo-abbr` | [心エコー検査に頻出する英略語(abbreviation)](https://square.umin.ac.jp/kennsa/echocardiography/text/abbreviation.html) | 東京大学医学部附属病院 検査部（UMIN掲載） | 2026-11取得 | 0 |

## 監査・生成の途中で追加した資料（x-repair-R-01）

| ID | 資料 | 発行 | 基準時点 | 引用数 |
|---|---|---|---|---:|
| `x-repair-R-01:jsbmr-osteo-shindan-2012` | [原発性骨粗鬆症の診断基準（2012年度改訂版）](https://jsbmr.umin.jp/guide/pdf/g-guideline.pdf) | 日本骨代謝学会・日本骨粗鬆症学会合同 原発性骨粗鬆症診断基準改訂検討委員会（Osteoporosis Japan vol.21 no.1 2013） | 2012年度改訂版（Osteoporosis Japan 21巻1号，2013年） | 2 |

