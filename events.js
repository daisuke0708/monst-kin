/* モンスト イベントスケジュール（2026-12-23更新）
   公式お知らせ（monster-strike.com/news）から転記。日時は日本時間。
   Museの定期実行（週次キャラ更新チェック等）で公式を確認して更新する。
   形式: {t:名前, c:分類, s:開始, e:終了, u:公式URL, n:補足（任意）,
          ic:アイコン用キャラ名（任意）, no:アイコン用図鑑No.（任意・icより優先）,
          img:アイコン用画像ファイル名または画像URL（任意・最優先）, pos:画像の表示位置（任意・object-position）, attr:アイコン属性（任意）,
          kw:検索用キーワード（任意）}
   アイコンは ic のキャラ名でプリセット（chars.js）を引き、図鑑No.の画像を表示する。
   初回降臨はそのキャラ、ガチャは目玉キャラ、コラボは代表キャラを ic に入れる。
   プリセット未収録の新キャラでも ic に名前を入れておけば、収録された時点で自動で画像になる。
   アイテム・クエストのアイコンは img に Monster Strike Wiki (Fandom) のファイル名、または
   公式お知らせのバナー画像URLを入れる（バナーは右端のエンブレムが出るよう pos:'100% 50%'）。
   既知の公式バナー: 破界の星墓=https://www.monster-strike.com/entryimage/ePpnfQGw_hakainoseibo.png
   未開の幻洞=https://www.monster-strike.com/assets_mt/upload/AsLSkvKF20260806.png
   絶級トーナメント=https://www.monster-strike.com/entryimage/D9a8uEvA20220519_1g.png
   （いずれも2026-12-21に実画像とクロスサイト埋め込み可（200）を確認済み）
   （例: 真獣神玉=True_trans_gem.png、トク玉=Tokudama.png、オーブ=Orb.png、
   覇者の塔=Tower.png、禁忌の獄=Forbidden_abyss.icon.png。2026-12-21に実画像と
   クロスサイト埋め込み可（200）を確認済み。新しいファイルを使うときも同様に確認する）。
   ic も img も無い予定はカテゴリ色＋絵文字のプレースホルダ表示になる。
   終了したイベントは次回更新時に削除してよい（画面側でも自動で隠す）。
   EVENT_FORECASTS は検索したときだけ出る「次回開催の予想」。
   形式: {t:名前, c:分類, d:予想日（YYYY-MM-DD）, u:公式URL, basis:根拠, ic/no/img/kw:上と同じ}
   予想は定期開催など根拠があるものだけ入れ、basis に根拠を書く。公式発表が出たら
   EVENTS 側へ移して予想からは消す。予想日が過ぎたら次回分へ繰り上げる。 */
window.EVENTS_UPDATED='2026-12-23';
window.EVENTS=[
{t:'ガチャ「STARLIGHT MIRAGE」',c:'ガチャ',s:'2026-12-22T12:00',e:'2026-12-24T11:59',u:'https://www.monster-strike.com/news/20261221_1.html',n:'光属性キャラのみ排出。ジュリエット・宮本武蔵超UP',ic:'ジュリエット',kw:'STARLIGHT MIRAGE スターライトミラージュ 光属性 ジュリエット 宮本武蔵'},
{t:'トク玉で引ける！オールスター感謝ガチャ',c:'ガチャ',s:'2026-12-19T12:00',e:'2027-01-11T11:59',u:'https://www.monster-strike.com/news/20261217_5.html',n:'超・獣神くじ当選ガチャも同期限',img:'Tokudama.png',kw:'トク玉 オールスター 感謝 獣神くじ'},
{t:'超究極・兵クエスト「無明」',c:'クエスト',s:'2026-12-11T19:00',e:'2027-03-02T11:59',u:'https://www.monster-strike.com/news/20261203_3.html',n:'常時出現。デイリークリア体数報酬あり',ic:'無明',kw:'超究極 兵 無明 むみょう'},
{t:'クエストサーチ活用ミッション',c:'ミッション',s:'2026-12-21T04:00',e:'2026-12-26T03:59',u:'https://www.monster-strike.com/news/20261217_3.html',n:'クエストサーチでクリアするとオーブ1個',img:'Orb.png'},
{t:'禁忌の獄・禁忌の獄〜深淵〜',c:'クエスト',s:'2026-12-21T12:00',e:'2027-01-08T11:59',u:'https://www.monster-strike.com/news/20261218_1.html',img:'Forbidden_abyss.icon.png',kw:'禁忌 深淵 きんき'},
{t:'復刻モンストクリスマス6種',c:'ガチャ',s:'2026-12-22T12:00',e:'2026-12-25T23:59',u:'https://www.monster-strike.com/news/20261218_3.html',ic:'エリスα',kw:'クリスマス 復刻 エリスα リリネーヴェα ルルネーヴェα'},
{t:'神獣の聖域 金卵排出率2倍',c:'キャンペーン',s:'2026-12-22T00:00',e:'2026-12-31T23:59',u:'https://www.monster-strike.com/news/20261217_5.html',ic:'テンリン',kw:'神獣 聖域 金卵 テンリン'},
{t:'破界の星墓 ミッション挑戦期間',c:'締切',s:'2026-12-01T12:00',e:'2026-12-23T11:59',u:'https://www.monster-strike.com/news/20261126_1.html',n:'報酬の受取期限は12/24 3:59まで',img:'https://www.monster-strike.com/entryimage/ePpnfQGw_hakainoseibo.png',pos:'100% 50%',kw:'星墓 破界 せいぼ'},
{t:'デイリー真獣神玉を求めて',c:'クエスト',s:'2026-12-23T00:00',e:'2026-12-29T23:59',u:'https://www.monster-strike.com/news/20261217_5.html',img:'True_trans_gem.png',kw:'真獣神玉 デイリー'},
{t:'追憶の書庫 クリスマス期間限定クエスト再登場',c:'クエスト',s:'2026-12-24T00:00',e:'2026-12-25T23:59',u:'https://www.monster-strike.com/news/20261218_3.html',n:'初クリアで各オーブ1個',ic:'エリスα',kw:'追憶 書庫 クリスマス'},
{t:'覇者の塔・覇者の塔シーズンズ',c:'クエスト',s:'2026-12-07T12:00',e:'2026-12-25T11:59',u:'https://www.monster-strike.com/news/20261203_2.html',n:'物々引き換え・ミッションは12/27 11:59まで',img:'Tower.png',kw:'覇者 塔 はしゃ'},
{t:'オーブ大増量祭',c:'キャンペーン',s:'2026-12-17T19:00',e:'2026-12-25T23:59',u:'https://www.monster-strike.com/news/20261217_4.html',img:'Orb.png',kw:'オーブ 大増量'},
{t:'タイムシフト活用ミッション',c:'ミッション',s:'2026-12-26T04:00',e:'2026-12-31T03:59',u:'https://www.monster-strike.com/news/20261217_3.html',n:'タイムシフトでクリアするとオーブ1個',img:'Orb.png'},
{t:'新黎絶クエスト「アンビリデ」初登場',c:'クエスト',s:'2026-12-26T19:00',e:'2026-12-27T11:59',u:'https://www.monster-strike.com/news/20261217_6.html',n:'初クリアボーナスでアンビリデ10体',ic:'アンビリデ',kw:'黎絶 初登場 初回降臨 アンビリデ'},
{t:'五等分 アドベントカレンダーチャレンジ',c:'キャンペーン',s:'2026-12-18T12:00',e:'2026-12-27T11:59',u:'https://www.monster-strike.com/campaign-terms/261218/index.html',ic:'中野二乃α',kw:'五等分 アドベント コラボ'},
{t:'破界の星墓 次回出現予定',c:'予定',s:'2026-12-27T00:00',e:'2026-12-27T23:59',u:'https://www.monster-strike.com/news/20261126_1.html',n:'次回以降は毎月27日出現予定',img:'https://www.monster-strike.com/entryimage/ePpnfQGw_hakainoseibo.png',pos:'100% 50%',kw:'星墓 破界 せいぼ'},
{t:'かならず当たる！超・獣神くじ',c:'キャンペーン',s:'2026-12-19T12:00',e:'2026-12-28T03:59',u:'https://www.monster-strike.com/news/20261217_5.html',n:'応募は12/26 3:59まで',img:'Tokudama.png',kw:'獣神くじ くじ'},
{t:'未開の幻洞',c:'クエスト',s:'2026-12-14T12:00',e:'2026-12-29T11:59',u:'https://www.monster-strike.com/news/20261210_3.html',n:'ミッションは12/31 11:59まで',img:'https://www.monster-strike.com/assets_mt/upload/AsLSkvKF20260806.png',pos:'100% 50%',kw:'未開 幻洞 みかい'},
{t:'『五等分の花嫁』クリスマスコラボ',c:'コラボ',s:'2026-12-18T12:00',e:'2027-01-02T11:59',u:'https://www.monster-strike.com/news/20261217_2.html',ic:'中野一花α',kw:'五等分 花嫁 クリスマス コラボ 中野一花α 中野二乃α 中野三玖α 中野四葉α 中野五月α'}
];
window.EVENT_FORECASTS=[
{t:'破界の星墓',c:'予定',d:'2027-01-27',u:'https://www.monster-strike.com/news/20261126_1.html',basis:'公式：次回以降は毎月27日に出現予定（時刻は未発表）',img:'https://www.monster-strike.com/entryimage/ePpnfQGw_hakainoseibo.png',pos:'100% 50%',kw:'星墓 破界 せいぼ'},
{t:'絶級トーナメント',c:'クエスト',d:'2026-12-26',u:'https://www.monster-strike.com/news/event/',basis:'定期開催：毎月26日ごろ開始（公式発表前の予想）',img:'https://www.monster-strike.com/entryimage/D9a8uEvA20220519_1g.png',pos:'100% 50%',kw:'絶級 トーナメント'},
{t:'覇者の塔',c:'クエスト',d:'2027-01-07',u:'https://www.monster-strike.com/news/20261203_2.html',basis:'定期開催：毎月7日ごろ開始（公式発表前の予想）',img:'Tower.png',kw:'覇者 塔 はしゃ'},
{t:'未開の幻洞',c:'クエスト',d:'2027-01-14',u:'https://www.monster-strike.com/news/20261210_3.html',basis:'定期開催：毎月14日ごろ開始（公式発表前の予想）',img:'https://www.monster-strike.com/assets_mt/upload/AsLSkvKF20260806.png',pos:'100% 50%',kw:'未開 幻洞 みかい'},
{t:'禁忌の獄',c:'クエスト',d:'2027-01-21',u:'https://www.monster-strike.com/news/20261218_1.html',basis:'定期開催：毎月21日ごろ開始（公式発表前の予想）',img:'Forbidden_abyss.icon.png',kw:'禁忌 深淵 きんき'}
];
