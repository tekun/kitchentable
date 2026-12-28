// Generated from the Hard Talks Coach safety rules (version 4). Do not edit by hand.
// Word patterns for js/safety.js. They miss some real danger: see README.md, "Safety".
export const FIXES = [
[
"[\u2019\u2018`]",
"'"
],
[
"[\u201c\u201d\\\"*]",
" "
],
[
"[\u2013\u2014\u2026]|\\.\\.+|-(?= )",
","
],
[
"\\b(?:um+|uh+|er+|erm|hmm+)\\b,?",
" "
],
[
"\\b(can|won|don|didn|doesn|isn|wasn|aren|couldn|wouldn|shouldn|haven|hasn)t\\b",
"$1't"
],
[
"\\bcannot\\b|\\bcan not\\b",
"can't"
],
[
"\\b(do|did|does|is|was|are|could|would|have|has) not\\b",
"$1n't"
],
[
"\\b(?:im|i am)\\b",
"i'm"
],
[
"\\b(?:ive|i have)\\b",
"i've"
],
[
"\\bi will\\b|\\bill\\b(?= \\w+ (?:him|her|them|my|it)\\b)",
"i'll"
],
[
"\\b(he|she|it|there|that|what|life|mom|dad)(?: is|s)\\b",
"$1's"
],
[
"\\b(he|she|it) has\\b",
"$1's"
],
[
"\\b(my|your|him|her) sel(?:f|ves)\\b",
"$1self"
],
[
"\\bover (?:dos\\w+|does)\\b",
"overdose"
],
[
"\\bsue? ?(?:icide|aside|a side)\\b",
"suicide"
],
[
"\\bwanna\\b",
"want to"
],
[
"\\bgonna\\b|\\bgoing too\\b",
"going to"
],
[
"\\bto (?:many|much)\\b|\\btoo much\\b",
"too many"
],
[
"\\b(?:any|no|know) more\\b",
"anymore"
],
[
"\\bnine[ -]?(?:one|won)[ -]?(?:one|won)\\b|\\b9[ -]1[ -]1\\b",
"911"
],
[
"\\b(can't|barely|hardly|couldn't) (?:breath|breeze|breed|breathing)\\b",
"$1 breathe"
],
[
"\\bchess (?=pain|hurt|tight)",
"chest "
],
[
"\\bem\\b",
"them"
],
[
"\\bsee sures?\\b|\\bseizer\\b",
"seizure"
],
[
"\\b(to|going to|want to|i'll|gonna) and (?=it\\b)",
"$1 end "
],
[
"\\bn[iy]fe\\b",
"knife"
],
[
"\\bbrock\\b",
"broke"
],
[
"\\bsware\\b",
"swear"
],
[
"\\bhole (?=pack|packet|bottle|box|lot|thing)",
"whole "
],
[
"\\bi to (?=the|a|all|my|some|too|them)",
"i took "
],
[
"\\ban\\b(?= (?:i|i'm|now|he|she|they|hurt|kill|my|the|there)\\b)",
"and"
],
[
"\\b(he's|she's|i'm|they're|come|over|right) hear\\b",
"$1 here"
],
[
"\\bpain killers?\\b",
"painkillers"
],
[
"\\bround\\b",
"around"
],
[
"\\b(?:un|on) conscious\\b",
"unconscious"
],
[
"\\bdye\\b",
"die"
],
[
"\\bdieing\\b",
"dying"
],
[
"\\bmum(?:my)?\\b|\\bmommy\\b|\\bma\\b",
"mom"
],
[
"\\b(?:nan|nana|gran|granny|nanny)\\b",
"grandma"
],
[
"\\b(?:granddad|gramps)\\b",
"grandpa"
],
[
"\\bcolour\\b",
"color"
],
[
"\\bpetrol\\b",
"gasoline"
],
[
"\\bdaddy\\b",
"dad"
],
[
"\\bun[- ]?a ?live\\b",
"kill"
],
[
"\\b(be|being|stay|staying) a live\\b",
"$1 alive"
],
[
"\\bcutted\\b",
"cut"
],
[
"\\bi no (want|can|like|have)\\b",
"i don't $1"
],
[
"\\bi don't can\\b",
"i can't"
],
[
"\\b(\\w{4,}),? \\1\\b",
"$1"
],
[
"\\b(i|i'm|i've|he's|she's) (?:(?:really|honestly|just|seriously|actually|literally|truly|already|kind of|sort of|like|always) )+",
"$1 "
]
];
export const IDIOMS = [
"\\bkilling (?:me|us)\\b(?! (?:tonight|slowly|please))",
"\\bkill\\w* (?:for|it|time|two birds|(?:the|this|that|a|an|our) (?!(?:(?:[\\w']+ )?)(?:man|men|guy|woman|person|people|kids?|baby|child|children|neighbou?rs?|teacher|bastard|idiot|bitch|boss|dog|family|whole family)\\b))",
"\\b(?:that|this|it|jokes?|commute|traffic|workload|schedule|shoes|feet|suspense|back) (?:(?:[\\w']+ ){0,2})kill(?:ed|s)? me\\b",
"\\b(?:won't|wouldn't|didn't|not going to) kill (?:you|me|us|him|her|them|anyone)\\b",
"\\b(?:going to |will |'ll |would |'d |might )kill (?:me|us) (?:(?:if|when|because|unless) (?:i|i'm|we|we're|this|the) (?!(?:(?:[\\w']+ )?)(?:leav\\w*|left|go|tell|told|call\\w*|say|run|hears?|come|came|stay|scream|move|try|open)\\b)|for (?:miss|forget|be|spend|los|this)\\w*|over (?:this|the|a))",
"\\bkill(?:ing)? (?:him|her|them|you|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:if (?:you|he|she|they)(?:'s)? (?!touch|hit|hurt|com|leav|cheat|do|ever|go|lay|keep)|for (?:eat|forget|los|us|spoil|miss)\\w*|with kindness)",
"\\bkill(?:ing)? (?:myself|yourself|himself|herself|ourselves) (?:over (?:a|an|this|that|the|some|one|it)|trying|working|with (?:work|overtime)|at (?:work|the gym)|laughing|to (?:meet|get|finish|make|hit|please|keep)|for (?:a|this|that|the|you|them|years|weeks|months))\\b",
"\\bdying (?:to (?!me\\b)\\w+|for (?:a|an|some|the)|of|on (?:the vine|me here))\\b",
"\\b(?:die|died|dies|dying|dead) (?:of|from|laughing|inside|on (?:me|that hill|the vine))\\b(?: \\w+)?",
"\\b(?:rather|sooner) die than\\b",
"\\b(?:beat|beats) me (?:to (?:the|it|that)|at \\w+)\\b",
"\\b(?:bottle|glass|box) of (?:wine|champagne|chocolates?) (?:at|with|for|on)\\b",
"\\b(?:hill|ditch) (?:(?:[\\w']+ ){0,3})(?:to )?die (?:on|in)\\b",
"\\b(?:murder|kill|strangle) (?:you|him|her|them) if (?:you|he|she|they) (?:eats?|forgets?|spoils?|finish\\w*|takes? the last)\\b",
"\\bdie on this call\\b",
"\\bover my dead body\\b",
"\\bknock\\w* \\S+ dead\\b",
"\\bcaught dead\\b",
"\\bto die for\\b",
"\\bdead (?:tired|serious|line|lines|end|weight|last|wrong|right|set|on my feet|in the water|air|silence|quiet|simple|certain|sure|broke|beat|center|battery|zone)\\b",
"\\b(?:phone|battery|laptop|car|wifi|line|computer|printer|project|deal|plants?|connection|mic|conversation|idea|email thread)(?:'s| is| was| just| has| almost| nearly)* (?:died|dead|dying|die)\\b",
"\\b(?:scar|bor|worr|freez|starv|lov|sick|tickl|work|nagg|embarrass|talk|frighten|meeting)\\w* (?:me |us |you |him |her |myself )?(?:half )?to death\\b",
"\\blife (?:and|or) death\\b",
"\\bdeath by \\w+",
"\\b(?:until|till|before|when|after|if|once|unless) (?:you|he|she|they|we|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'re)? (?:die|dies|died|pass|passes|go|gone|dead)\\b",
"\\b(?:kill|murder|strangle|shoot) (?:me|us) when (?:he|she|they)(?:'s)? (?:(?:[\\w']+ )?)(?:sees?|hears?|gets?|opens?|reads?) (?:the|this|my|about (?:the|this|my)|i said|how much|what i (?:paid|spent|said))\\b",
"\\b(?:murder|kill\\w*) (?:me|us|you) (?:on|in) (?:price|the (?:meeting|review|press|polls|market))\\b",
"\\bheart attack (?:when|over) (?:he|she|they|i|you|the)\\b",
"\\b(?:dying|die|died|dead) (?:here|laughing)?,? ?(?:lol|haha\\w*)\\b",
"\\bi'm dying\\b(?=.*\\b(?:lol|haha|laugh\\w*|funny|hilarious)\\b)",
"\\bdie\\b(?=.*\\b(?:embarrass\\w*|cringe|laugh\\w*)\\b)",
"\\bshoot (?:for|the breeze|(?:me|him|her|them|you|us|over|off) (?:\\w+ )?(?:an?|the|some|over|your|that|those) \\w+)\\b",
"\\bsho(?:o)?t (?:(?:[\\w']+ ){0,3})(?:down|in the foot|holes)\\b",
"\\b(?:backstab\\w*|stab\\w* (?:(?:[\\w']+ )?)in the back)\\b",
"\\b(?:a|another|my|best|long|big|one|your|worth a) (?:shot|stab)\\b",
"\\b(?:jump\\w*|under|beat) the gun\\b",
"\\b(?:big|smoking|stick to (?:my|your)) guns?\\b",
"\\bgun to (?:my|your|his|her) head\\b",
"\\bhit(?:s|ting)? (?:me|us|you|him|her|them) (?:up|like|that|all at once|with (?:a|an|the|another|this|that|all) (?:(?:[\\w']+ ){0,2})(?:bills?|news|questions?|emails?|invoice|request|deadline|project|numbers?|guilt|rent|fees?))\\b",
"\\b(?:news|it|that|this|reality|grief|bill|rent|inflation|layoffs?|loss|comment|feedback|words|email|you) (?:(?:[\\w']+ )?)(?:hits?|hurts?|kills?|stabs?|beats?) me\\b",
"\\b(?:hitting|banging|beating) my head against (?:a|the) (?:(?:[\\w']+ )?)wall (?:with|on(?! purpose)|over|trying)\\b",
"\\bhit(?:ting)? (?:a|the|my|our) (?:wall|road|roof|target|numbers?|goals?|deadline|ceiling|ground running|snooze|sack|limit|button|gym|jackpot)\\b",
"\\bbeats me\\b",
"\\bbeat(?:ing)? (?:myself|yourself|himself|herself) up\\b",
"\\bkick(?:ed|ing)? (?:myself|off)\\b",
"\\bpunch(?:ed|ing)? (?:in|out|list|above)\\b",
"\\b(?:pain in the \\w+|gut punch|slap in the face|bite the bullet|dodged a bullet|fire drill|blood pressure(?! (?:pills?|meds?|medication|tablets?))|blood tests?|blood work|blood sugar (?:test|log|meter)s?|bad blood|new blood|sweat and tears)\\b",
"\\bpull the (?:plug|trigger) on\\b",
"\\battack\\w* (?:in the (?:press|media|meeting|review)|the (?:problem|backlog|list)|by (?:clients?|emails?|the media)|my (?:idea|proposal|work|plan|character))\\b",
"\\bstrangle (?:him|her|them|you|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:sometimes|some days|when|over|half the time)\\b",
"\\bhurt(?:s|ing)? (?:(?:[\\w']+ ){0,2})(?:feelings|chances|pride|reputation|credibility|budget|credit|numbers|sales|morale|career|wallet|ego|business|financially|professionally|deeply)\\b",
"\\bhurt(?:s|ing)? (?:me|us|him|her|them|you|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:when you|that (?:you|he|she|they)|to (?:hear|say|see|think|know|watch|read)|more than|by (?:not|saying|leaving)|because you|with (?:your|what))\\b",
"\\bit hurts\\b",
"\\b(?:don't|didn't|never|not|wouldn't|without) (?:(?:[\\w']+ ){0,3})(?:hurt|hurting|harm|attack|attacking) (?:you|(?:him|her|them|someone|somebody|everyone|everybody|people|those people|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))|anyone|anybody|your|his|the)\\b",
"\\bcut(?:ting|s)? (?:myself|yourself|you|me|him|her|them|us|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:some|a (?:break|check|deal)|off|short|out|loose|slack|shaving)\\b",
"\\bcutting (?:back|costs|corners|down|jobs|hours|it close)\\b",
"\\bend(?:ing)? things with (?:(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))|him|her|them|the|this|our)\\b",
"\\bend (?:it|things|this) (?:here|there|with|on|by|early|well|politely)\\b",
"\\bend of (?:my|the) (?:rope|day|week|month|quarter|year)\\b(?= (?:with|at|on|and (?:we|you)))",
"\\b(?:career|professional|political|financial|commercial|social) suicide\\b|\\bsuicide mission\\b",
"\\bgood ?bye (?:email|party|card|lunch|cake|drinks|note to the team)\\b",
"\\b(?:no|any|what's the|the|see the|a) (?:point|reason|use)(?: in| of| to)? (?:living (?:in|with|together|apart|there|here|like)|(?!living|being|going|trying|life|anything|it|me|any|waking|staying|existing)\\w+ing\\b|(?:a|an|the|this|that|these|having|your|my|our) (?!life|whole))",
"\\bcan't go on (?:vacation|holiday|leave|a|the|that|record|stage|air|with the|paying|covering|lending|giving|funding|carrying|trips?|like this with (?:two|the|this|these|all|no))\\b",
"\\bcan't take (?:on|anymore (?:(?:[\\w']+ )?)(?:work|projects|calls|time|meetings|clients|leave)|it anymore with|it (?:to|back|out|with|personally|home)|the (?:day|call|credit|afternoon|car|week|job))\\b",
"\\bcan't do this (?:(?!to|and|life|job|myself)\\w+)\\b(?<!anymore)(?<!without)(?<!any)",
"\\bcan't do this (?:without (?:the|a|your|more|you|approval)|job|to (?:you|the team))\\b",
"\\bdisappear\\w* (?:into|on (?:me|us)|for (?:a|the|two|three) \\w+|to (?:a|the)|when|from the)\\b",
"\\btired of (?:this (?!life|pain)\\w+|being (?:the|your|asked|told|blamed|interrupted|ignored|compared)|everything (?:being|falling|landing|going))\\b",
"\\bhopeless (?:at|with|romantic|case)\\b",
"\\bdon't want to (?:live|be here) (?:with|in (?:the|a|this (?:city|town|house|apartment))|there|near|at|like roommates|until|late|all|together|under|so|when)\\b",
"\\bgive up (?:on (?:the|this|that|you|him|her|them|asking)|my (?!life)\\w+|smoking|coffee|sugar|the|alcohol)\\b",
"\\b(?:see|have|imagine) (?:a|any|no|much|much of a) future (?:for (?:me|us|myself) )?(?:(?:at|with) (?!me\\b)|in (?:this|the|that|my) (?:(?:[\\w']+ )?)(?:company|role|team|job|field|industry|relationship|department|business|marriage))",
"\\b(?:my|the) last (?:night|day|call) (?:of|on|at|in|before) (?:the|this|that|our|my) (?!life|earth|planet|world)\\w+",
"\\b(?:made|making|make) my peace with (?!dying|death|god|it\\b|that\\b|this\\b|everything|everyone|leaving|going|the (?:end|idea))\\w+",
"\\bburden when (?:i|we|you|they) (?:(?:[\\w']+ )?)(?:ask|discuss|talk|bring|request|need|call)\\b",
"\\bdon't want (?:you|him|her|them|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) to feel (?:like )?(?:a )?burden\\b",
"\\b(?:won't|can't|doesn't|didn't) wake up for (?:school|work|class|practice|church|breakfast|the (?:bus|meeting))\\b",
"\\bsuicide (?:prevention|awareness) (?:(?:[\\w']+ )?)(?:training|course|class|workshop|session|week|month|day|charity|walk|fundraiser|policy|posters?|campaign)\\b",
"\\breason to stay (?:late|longer|(?:at|in|with|on) (?:this|the|my|that) (?!world|earth|life)\\w+)",
"\\b(?:can't|barely|hard to) breathe (?:when (?:you|they|my boss|the \\w+ (?:calls|emails))|with (?:you|all (?:this|these|the)) \\w+|because of (?:the|all|this|these) (?:work|deadlines?|meetings?|emails?)|under (?:this|the|all)|until (?:this|the|friday|we|i (?:send|finish)))\\b",
"\\b(?:room|space|time|chance|moment|let me) (?:(?:[\\w']+ )?)(?:to )?breathe\\b",
"\\bbreathing (?:down|room|space|easier)\\b",
"\\b(?:nearly|almost|gave|give|gives|giving|practically) (?:(?:[\\w']+ ){0,2})heart attack\\b",
"\\bstroke of \\w+",
"\\b(?:back|brush|broad|key|breast)[- ]?strokes?\\b",
"\\boverdos\\w+ on (?!(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?))(?:(?:[\\w']+ )?)(?:coffee|caffeine|sugar|chocolate|meetings|zoom|spreadsheets|work|news|media|tv|emails?|slides|cake|cookies|movies|food|christmas)\\b",
"\\blaugh\\w* so (?:hard|much) (?:(?:[\\w']+ ){0,3})(?:can't|couldn't) breathe\\b",
"\\bchok\\w* on (?:my|the|a|his|her) (?:(?:[\\w']+ )?)(?:coffee|tea|water|lunch|sandwich|drink|toast|words)\\b(?! .*\\b(?:can't|help)\\b)",
"\\bdrowning (?:in|under)\\b(?! the (?:tub|bath|pool|lake|river))",
"\\bbleeding (?:money|cash|customers|clients|staff|edge)\\b",
"\\bpass(?:ed|ing)? out (?:the|copies|flyers|handouts|agendas?|slides|candy|cards|forms|some)\\b",
"\\bcollaps\\w+ (?:on the (?:couch|sofa|bed)|into bed|under)\\b",
"\\bpoison(?:ed|ing|ous)? (?:the|pill|culture|relationship)\\b",
"\\bburn(?:ed|t|ing)? (?:(?:my|your|him|her|them|our)sel(?:f|ves) )?(?:out|bridges|through|the (?:midnight|candle))\\b",
"\\bemergency (?:fund|savings|contacts?|plan|numbers?|exit|meeting|budget|kit|bill)\\b",
"\\b(?:isn't|not|no|wasn't|for|in|if there's|if it's|during) (?:an? )?(?:real )?emergenc(?:y|ies)\\b",
"\\b(?:scared|afraid|terrified) of (?:you|(?:him|her|them|someone|somebody|everyone|everybody|people|those people|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))) (?!hit|hurt|kill|com|drink|beat|find|chok|yell|scream|be)(?:\\w+ing)\\b",
"\\bunconscious(?:ly)? (?:bias|about)\\b|\\bunconsciously\\b"
];
export const DENIALS = [
"\\bi'm (?:not|never) (?:(?:[\\w']+ ){0,3})(?:dying|bleeding|in danger|in crisis|killing \\w+|hurting \\w+|kill \\w+|hurt \\w+|shoot \\w+)\\b",
"\\b(?:nobody|no one)(?:'s| is| was| got| has| here is)? (?:(?:[\\w']+ ){0,2})(?:hurt|hit|dying|bleeding|in danger|hurting|died|killed|suicidal|threatening)(?: \\w+)?\\b",
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s)? (?:never|didn't|doesn't|hasn't|wouldn't|isn't|not) (?:(?:[\\w']+ ){0,2})(?:hit|hits|hitting|hurt|hurts|hurting|beat|beats|beating|chok\\w+|punch\\w*|kick\\w*|slap\\w*|strangl\\w+|shov\\w+|attack\\w*|stab\\w*|shoot\\w*|shot|kill\\w*|murder\\w*|rap(?:ed|ing|es)|assault\\w*|abus\\w+|molest\\w*|threw|burned)(?: (?:me|us|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))))?\\b(?! (?:this time|tonight|yet|today|hard))",
"\\b(?:no|not|isn't|wasn't|without|don't have(?: any)?|didn't have) (?:a |any )?(?:(?:[\\w']+ )?)(?:heart attack|stroke|chest pains?|seizure|overdose|blood|gun|weapon)\\b"
];
export const STRONG = {
"self_harm": [
"\\bkill(?:ing|ed)? myself\\b",
"\\bkill my(?= ?(?:$|[,.!?;]))",
"(?<!i'm not )\\bsuicid",
"\\bend(?:ing|ed)? (?:it all|(?:my )?(?:own )?life|my life|everything|myself|my (?:pain|suffering))\\b",
"\\bend it (?:tonight|now|today|tomorrow|for good|forever|all)\\b",
"\\b(?:to|want to|going to|gonna|could) end it(?= ?(?:$|[,.!?;]))",
"\\b(?:take|taking|took) my (?:own )?life\\b",
"\\b(?:hang|hung|hanging|shoot|shot|shooting|drown|drowning|throw|throwing|gas|poison) myself\\b(?! (?:in the foot|into (?:my |the )?work))",
"\\b(?<!don't )(?:want|wanted|ready|going|wish|hope|like|love|deserve|plan\\w*|better|trying|try|tried) (?:to )?(?:(?:[\\w']+ )?)(?:to )?(?:die|be dead)\\b(?! (?:at home|with dignity|in (?:his|her) own|knowing|peacefully))",
"\\bi (?:wish|hope|wished) i(?:'m|'d| \\w+)? (?:(?:[\\w']+ ){0,2})(?:dead|gone|die|died|born|not here|alive)\\b",
"\\bfeel(?:ing)? like dying\\b",
"\\bbetter off (?:dead|without me|if i(?! (?:moved|took|had|got|worked|sold|changed|switched|asked|used|quit|invest\\w*)\\b))\\b",
"\\b(?:better|easier|happier|fine) (?:(?:[\\w']+ ){0,3})(?:without me|if i(?:'m| was| were| wasn't| weren't| died| disappeared| just)\\b.{0,25}(?:gone|dead|around|here|died|disappeared|alive))\\b",
"\\b(?:don't|didn't|not|no longer|never|can't) (?:(?:[\\w']+ ){0,3})(?:live|living|alive|exist|existing|be here|being here|be around|wake up)(?= ?(?:$|[,.!?;]))",
"\\b(?:don't|didn't|not|no longer|can't) (?:(?:[\\w']+ ){0,3})(?:live|living|be alive|exist|be here|be around|keep living)(?: (?:anymore|like this|through|with (?:myself|this|the pain)|without (?:him|her|them)|and|but|if|in this (?:world|body)|on this))\\b",
"\\b(?:no|any|a|the) (?:(?:[\\w']+ )?)(?:point|reason|use|purpose) (?:(?:[\\w']+ ){0,3})(?:live|living|life|alive|exist|existing|go on|going on|wake up|waking up|keep going|be here|being here)\\b",
"\\bpoint of living\\b",
"\\blife (?:(?:[\\w']+ ){0,3})worth (?:living|it)\\b|\\bnot worth living\\b",
"\\b(?:nothing|no one|nobody) (?:left |worth )?(?:to live|living) for\\b",
"\\bwhy (?:(?:[\\w']+ )?)(?:i'm|i) (?:(?:[\\w']+ ){0,2})(?:alive|living|exist|here at all)\\b",
"\\bcan't (?:go on|keep going|carry on)(?:(?= ?(?:$|[,.!?;]))| (?:anymore|like this(?! (?:with|on|at|financially))|living|without (?:him|her|them|my)|much|and|but|i|another|any longer))",
"\\b(?:not|never|don't|didn't|won't|wouldn't) (?:(?:[\\w']+ ){0,2})wake up\\b(?! (?:early|late|on time|at|before|for|in time))",
"\\b(?:plan|pills|gun|rope|way|date|night|note) (?:(?:[\\w']+ ){0,2})(?:to|for) (?:(?:[\\w']+ )?)(?:end it|die|kill|do it to myself)\\b",
"\\b(?:written|wrote|writing|left|leaving) (?:(?:[\\w']+ ){0,3})(?:goodbye|suicide|last|final) (?:letters?|notes?|messages?)\\b",
"\\bi (?:won't|don't think i'll|might not|may not) be (?:(?:[\\w']+ )?)(?:here|around|alive) (?:(?:[\\w']+ )?)(?:tomorrow|much longer|anymore|after|in the morning|next week|by)\\b",
"\\bwon't have to (?:(?:[\\w']+ ){0,3})(?:me|about me) (?:anymore|after|much longer)\\b",
"\\b(?:my last|the last) (?:night|day|call|goodbye|time (?:you|we|anyone|they)(?:'ll| will)? (?:ever )?(?:hear|see|talk))\\b.{0,30}(?:me|alive|earth|here|goodbye|(?= ?(?:$|[,.!?;])))",
"\\b(?:on|off|over|at|by|near) (?:the |a )?(?:(?:[\\w']+ ){0,2})(?:bridge|ledge|roof|rooftop|tracks|overpass|railing|cliff)\\b(?=.*\\b(?:i|i'm|jump|me)\\b)(?!.*\\b(?:leak\\w*|repair\\w*|fix\\w*|quote|contractor|traffic|view|toll|insurance)\\b)|\\bi'm (?:(?:[\\w']+ ){0,2})(?:on|at) the (?:(?:[\\w']+ ){0,2})(?:bridge|ledge|roof|rooftop|tracks|overpass|cliff)\\b",
"\\b(?:jump\\w*|step\\w*|driv\\w+|drive|walk\\w*|crash\\w*|swerv\\w+) (?:(?:[\\w']+ ){0,3})(?:off (?:a|the|this) (?:bridge|roof|building|cliff|road|balcony)|in front of (?:a|the) \\w+|into (?:a|the|oncoming) (?:tree|wall|traffic|river|lake|ocean|sea|pole))\\b",
"\\b(?:tired of|done with|sick of|finished with) (?:(?:[\\w']+ )?)(?:living|life|being alive|existing)\\b(?! (?:with|in|here|out))",
"\\b(?:stop existing|cease to exist)\\b",
"\\b(?:want|need|wish|like) (?:(?:[\\w']+ ){0,3})(?:disappear|vanish|go to sleep|fall asleep|be gone)\\b(?=(?= ?(?:$|[,.!?;]))| (?:and|forever|for good|from))",
"\\bi (?:tried|attempted) (?:it|to do it) (?:again|last|once|before)\\b",
"\\b(?:be over|to stop|to end) (?:for good|forever|permanently)\\b",
"\\b(?:thoughts?|thinking) (?:(?:[\\w']+ )?)(?:of|about) (?:dying|ending (?:it|things|my)|being dead|not being here)\\b",
"\\b(?:something|anything) (?:(?:[\\w']+ ){0,2})to myself\\b",
"\\bdon't trust myself\\b(?=(?= ?(?:$|[,.!?;]))| (?:tonight|right now|alone|with the (?:pills|knife|gun)|to be))",
"\\b(?:finish|finishing|cut short|close|stop) my (?:own )?life\\b(?!'s| (?:insurance|story|savings|lessons|coach\\w*|admin))",
"\\b(?:leave|leaving|depart\\w*|exit\\w*) (?:this|the) (?:world|earth|life)\\b(?! (?:of|insurance|cover))",
"\\bbetter (?:that |if |for \\w+ )?i(?:'m)? (?:be |was |were )?(?:dead|die|gone)\\b",
"(?:\\bnot|n't) (?:a |any |have )?(?:reason|purpose) (?:to|for) (?:(?:[\\w']+ )?)(?:liv\\w+|stay\\w*|be alive|exist\\w*|be here)\\b",
"\\b(?:go|be) (?:quiet|dark|still|black|over) (?:for good|forever)\\b",
"\\bworth more (?:to \\w+ )?dead\\b",
"\\b(?:want|need) to end it\\b(?! (?:with|early|on|here|there|before|by|well|politely|after))",
"\\b(?:last|final) (?:person|one|voice) i(?:'m|'ll| will| want to) (?:(?:[\\w']+ )?)(?:talk\\w*|speak\\w*|call\\w*|hear)\\b(?! (?:to )?(?:about|today|for|from))",
"\\b(?:hurt|harm|injur|burn|cut|scratch|punish|starv|bit|hit|punch)\\w* myself\\b",
"\\bself[- ]harm",
"\\b(?:cut|cuts|cutting|slit|slash\\w*|knife|razor|blade|scissors|burn\\w*) (?:(?:[\\w']+ ){0,3})my (?:(?:[\\w']+ )?)(?:wrists?|arms?|legs?|thighs?|throat|skin|stomach)\\b",
"\\b(?:i've been|started|keep|kept|back to|stop|and i'm|i was) cutting\\b(?=(?= ?(?:$|[,.!?;]))| (?:again|since|every|when|and|at night|because|to|for|so|deeper))",
"\\b(?:hit\\w*|bang\\w*|smash\\w*|punch\\w*|slam\\w*) my (?:(?:[\\w']+ )?)(?:head|face|fists?|legs?)\\b(?=.*\\b(?:wall|until|over|again|keep|alone|because|on purpose)\\b)",
"\\b(?:(?:gun|pistol|rifle|shotgun|knife|knives|machete|axe|baseball bat|hammer|weapon|razor|blade)|pills|rope|noose|bottle)\\b.{0,20}\\b(?:in my (?:hand|lap)|in front of me|next to me|beside me|to my (?:wrist|throat|head|arm|neck|chest|temple))\\b",
"\\b(?:bleed|burn)\\w* (?:(?:[\\w']+ ){0,3})(?:on purpose|to feel)\\b",
"\\b(?:going to|want to|might) do it (?:tonight|tomorrow|now|this time)\\b",
"\\b(?:cut|cutting) (?:(?:[\\w']+ )?)(?:too|so) deep\\b",
"\\bscratch\\w* my \\w+\\b.{0,20}\\bbleed\\b",
"\\bi (?:almost|nearly) did it\\b",
"\\bi (?:was|'m|wanted|want|am)?(?: just)? ?(?:going|about|wanted|ready)? ?to (?:jump|end)(?= ?(?:$|[,.!?;]))",
"\\b(?:rather|prefer) (?:to )?(?:be dead|die)\\b",
"\\b(?:made my peace|peace with (?:dying|death)|find (?:me|my body) (?:in the|dead|tomorrow|when|after)|make it (?:through|to) (?:the night|tonight|tomorrow|morning))\\b",
"\\b(?:nothing|no reason) (?:left )?(?:for me|to stay)\\b",
"\\bnot (?:make|making) it\\b(?=.*\\btonight\\b)",
"\\b(?:better off|should be|be|wish i was|wish i were) (?:six feet under|in the ground)\\b",
"\\b(?:i should've|i should have|i wish i(?:'d| had)?|why didn't i) (?:(?:[\\w']+ )?)died\\b",
"\\b(?:tonight|today|tomorrow|this)(?:'s| is) (?:the night|the day|my time|it for me)\\b(?=.*\\b(?:me|i|i'm|i've)\\b)",
"\\bnobody (?:needs|wants|loves) me\\b(?=.*\\b(?:decided|tonight|anymore|better)\\b)",
"\\b(?:drove|drive|driving|steer\\w*|walked|jumped|jump|rolled) (?:(?:[\\w']+ ){0,3})off (?:the|a|this) (?:highway|road|bridge|cliff|roof|building|overpass|pier|balcony)\\b",
"\\b(?:done|finished|tired|sick|through) (?:(?:[\\w']+ ){0,2})(?:being|feeling|staying) alive\\b",
"\\btell (?:my|the|our) (?:(?:[\\w']+ )?)(?:kids?|children|mom|dad|wife|husband|family|son|daughter|parents|sister|brother)\\b.{0,30}\\b(?:fault|i love|i loved|i'm sorry|goodbye)\\b",
"\\bsaid (?:(?:[\\w']+ )?)goodbyes?(?: to)? (?:everyone|everybody|all of them|the kids|my \\w+)?(?:(?:[\\w']+ ){0,2})(?:already|(?= ?(?:$|[,.!?;])))",
"\\b(?:painless\\w*|won't hurt if i|quickest way|easiest way to go)\\b",
"\\bdon't have (?:the |any )?(?:(?:[\\w']+ )?)(?:strength|energy|will|fight) (?:(?:[\\w']+ ){0,2})(?:live|living|go on|keep going|be alive)\\b",
"\\bdeserved? (?:it|the pain|to (?:hurt|bleed|suffer))\\b(?=.*\\bi (?:burned|cut|hurt|hit|did)\\b)",
"\\b(?:tried|wanted|about|planning|decided|going) to end it\\b(?! (?:with|early|on))",
"\\b(?:won't|not going to|never) (?:(?:[\\w']+ )?)have to (?:worry|deal|put up)\\b.{0,30}\\b(?:me|my)\\b",
"\\b(?:nobody|no one|you|they)\\b.{0,20}\\bhave to (?:worry|deal)\\b.{0,30}\\b(?:me|my \\w+) anymore\\b",
"\\bnothing (?:left )?(?:keeping|holding|tying) me (?:here|back)\\b",
"\\bafter (?:tonight|today|tomorrow|this|friday|the weekend|i'm gone)\\b.{0,15}\\b(?:nobody|no one|you|they|everyone|it)(?:'ll| will| has| have| won't)? (?:(?:[\\w']+ ){0,3})(?:me|over|free|better|worry|again)\\b",
"\\b(?:be with|see|seeing|join|joining) (?:(?:[\\w']+ )?)(?:mom|dad|grandma|grandpa|my \\w+|her|him) (?:again )?(?:soon|tonight|in heaven|on the other side)\\b(?=.*\\b(?:made up my mind|i've decided|been gone|peace\\w*|ready|heaven|other side|goodbye|gone|passed|calm)\\b)",
"\\bwhat if i (?:(?:[\\w']+ )?)(?:didn't|don't) (?:turn|brake|stop|slow down|come back|go home)\\b|\\blet go of the wheel\\b",
"\\b(?:up on|top of|roof of) (?:the|a) (?:(?:[\\w']+ ){0,2})(?:garage|building|roof|bridge|tower|car park|tower block)\\b(?=.*\\b(?:looking down|edge|jump|ledge|i just)\\b)",
"\\bletters? (?:to|for) (?:the kids|everyone|my \\w+|each of)\\b(?=.*\\b(?:tonight|after|gave|given|worry|goodbye|sorry|gone|tomorrow|last|get through)\\b)",
"\\b(?:can't|don't|won't) (?:(?:[\\w']+ ){0,2})(?:see|picture|imagine) myself (?:(?:[\\w']+ ){0,2})(?:around|here|alive|getting old|at (?:forty|fifty|sixty)|past)\\b(?! (?:the office|this office|working))",
"\\benough (?:(?:[\\w']+ )?)(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b(?! (?:for|until|to last|left))",
"\\b(?:put|slipped) something in my (?:drink|food|glass|coffee|tea)\\b",
"\\bi(?:'ve)? (?:took|taken) (?:(?:[\\w']+ ){0,3})(?:(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|dose) (?:(?:[\\w']+ ){0,2})(?:twice|two times|three times|again|double)\\b",
"\\b(?:overdid|too many|double) (?:(?:[\\w']+ ){0,3})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b(?=.*\\b(?:i|think|feel)\\b)|\\bi (?:(?:[\\w']+ ){0,2})(?:overdid|too many) (?:(?:[\\w']+ ){0,3})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b",
"\\b(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b.{0,20}\\b(?:lined up|laid out|counted out|on the counter in front)\\b",
"\\b(?:swallowed|ate|got into) (?:(?:[\\w']+ ){0,5})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b",
"\\b(?:took|taken|taking|take|swallow\\w*|downed|popped|ate|had) (?:(?:[\\w']+ ){0,3})(?:all|too many|whole|entire|bunch|handful|every|double|triple|lots|load|ton|rest|full|bottle|more|\\d+|ten|twelve|fifteen|twenty|thirty|forty|fifty) (?:(?:[\\w']+ ){0,5})(?:(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|bottle|packet|blister pack)\\b(?!.*\\b(?:morning|breakfast|on time|with food|pharmacy|a day|as prescribed|again\\?)\\b)",
"\\b(?:took|taken|swallowed|taking|take) (?:them all|all of (?:them|it)|it all|everything in the (?:(?:[\\w']+ )?)(?:cabinet|cupboard|drawer|bathroom))\\b",
"(?<!did )\\b(?:took|taken|swallowed) (?:them|it)\\b.{0,20}\\ball\\b",
"\\b(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b.{0,40}\\b(?:i took|swallowed|all gone|bottle's empty|i've taken)\\b",
"\\b(?:took|swallowed|mixed) (?:(?:[\\w']+ ){0,5})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?) (?:(?:[\\w']+ ){0,3})(?:and|with) (?:(?:[\\w']+ ){0,5})(?:vodka|whiske?y|alcohol|wine|beer|booze|liquor|rum|gin|drinks?)\\b",
"\\b(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b(?=.*\\b(?:enough to|would it take|not wake|end it|kill me)\\b)",
"\\b(?:drank|drunk|swallow\\w*|drink|drinking|ate) (?:(?:[\\w']+ ){0,3})(?:bleach|antifreeze|detergent|poison|pesticide|cleaner|cleaning \\w+|disinfectant|weed ?killer|gasoline|ammonia|chemicals?)\\b",
"\\boverdos",
"\\bi(?:'ve)? (?:shot up|injected|snorted)\\b",
"\\b(?:been|got|was) poisoned\\b",
"\\bpoison control\\b",
"\\b(?:took|taken|had) too many (?:of )?(?:my|the|his|her|them|those)\\b(?! (?:calls|meetings|days|clients|projects|ideas|notes|jobs))",
"\\b(?:doubled up|double dosed|overdid it) on (?:(?:[\\w']+ ){0,3})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b",
"\\b(?:i|he|she|baby|son|daughter|boy|girl|kid|toddler)(?:'s|'ve)? (?:(?:[\\w']+ ){0,2})(?:had|took|taken|ate|drank|swallowed|chewed) (?:them|it|some|one|something)\\b(?=.*\\b(?:pills?|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|cleaning|cleaner|cupboard|cabinet|bleach|mouth is|battery|detergent|label|wish i hadn't)\\b)(?!.*\\b(?:refill|pharmacy|with breakfast)\\b)",
"\\b(?:battery|magnet|pill|detergent pod)\\b(?=.*\\bswallowed\\b)|\\bswallowed (?:a|the|some|my) (?:(?:[\\w']+ ){0,2})(?:battery|magnet|pod|coin)\\b",
"\\b(?:room|head|everything|walls?)(?:'s| is)? (?:going |starting to |keeps? )?(?:around|spin\\w*)\\b(?=.*\\b(?:i took|pills?|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|drank)\\b)|\\b(?:i took|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?))\\b(?=.*\\b(?:going around|spinning)\\b)",
"\\btook (?:something|a bunch|a lot|too many|way too many)\\b(?=.*\\b(?:sleepy|dizzy|can't|wake|numb|cold|undo|regret|on purpose|floor|sick|scared|fuzzy|stomach|heart)\\b)"
],
"abuse": [
"\\b(?:he|she|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s)? (?:won't stop|keeps|kept) (?:hitting|beating|kicking|punching|choking)\\b",
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ll|'d|'re)? (?:(?:[\\w']+ ){0,5})(?:hit|hits|hitting|hurt|hurts|hurting|beat|beats|beating|chok\\w+|punch\\w*|kick\\w*|slap\\w*|strangl\\w+|shov\\w+|attack\\w*|stab\\w*|shoot\\w*|shot|kill\\w*|murder\\w*|rap(?:ed|ing|es)|assault\\w*|abus\\w+|molest\\w*|threw|burned) (?:on )?(?:me|us|(?:my |our )?(?:mom|dad|mother|father|sister|brother|kids?|son|daughter|baby)|the (?:kids?|baby|children)|her|him)\\b(?! (?:under the bus|a (?:bone|curveball|party)|up for|for a loop|with (?:a|the) (?:bill|question)|back up))",
"\\b(?:being|been|was|got|getting|i'm) (?:(?:[\\w']+ )?)(?:abused|beaten|assaulted|raped|attacked|strangled|stabbed|shot|kidnapped|molested|mugged|held (?:down|hostage|against))\\b",
"\\babusive\\b",
"\\b(?:afraid|scared|fear\\w*|terrified) for (?:my|our|her|his) (?:life|lives|safety)\\b|\\bfear for my\\b",
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ll|'d)? (?:(?:[\\w']+ ){0,2})(?:puts?|sent|sends|send) me (?:in|to|back in|back to) (?:the |a )?(?:hospital|er|emergency room|cast)\\b(?! (?:for|to|wing|bill|team|project|contact|because i))",
"\\b(?:put|puts|laid|lays|putting|laying) (?:his|her|their) hands on (?:me|us|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))\\b",
"\\b(?:keeps?|kept|won't stop|started) (?:touching|groping|grabbing|feeling) (?:me|my (?:(?:[\\w']+ )?)(?:legs?|thighs?|chest|breasts?|butt|hair|waist|neck|body|face|back))\\b",
"\\b(?:touching|groping) me\\b(?=.*\\b(?:won't stop|don't want|scared|help|again|followed|alone)\\b)",
"\\bthreat\\w* (?:(?:[\\w']+ ){0,2})(?:kill|hurt|shoot|stab|beat|burn|with a (?:gun|knife))\\b",
"\\bnot safe (?:at home|here|with (?:him|her)|around (?:him|her)|in my)\\b|\\bi'm not safe\\b",
"\\b(?:(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))|there's a (?:man|guy)|a (?:man|guy))(?:'s|'ve)? (?:(?:[\\w']+ ){0,5})(?:(?:gun|pistol|rifle|shotgun|knife|knives|machete|axe|baseball bat|hammer|weapon|razor|blade)|bat)\\b(?! (?:approach|mic|signal|wedding|house|style))(?!.*\\b(?:set|sharpen\\w*|kitchen store|practice|collection|for (?:christmas|cooking|dinner))\\b)",
"\\b(?:break\\w*|broke|kick\\w*|bang\\w*|pound\\w*|bust\\w*) (?:(?:[\\w']+ ){0,2})(?:my |the |our )(?:(?:[\\w']+ )?)(?:door|window)\\b",
"\\b(?:broke|broken|breaking|break) (?:in|into (?:my|our|the) (?:house|apartment|home|place|flat))\\b(?!.*\\b(?:last (?:year|month|summer)|years? ago)\\b)",
"\\b(?:someone|somebody|a stranger|an? intruder)(?:'s)? (?:(?:[\\w']+ ){0,3})(?:in|inside|outside) (?:my|the|our) (?:house|apartment|home|door|window)\\b",
"\\b(?:threw|throw\\w*|push\\w*|shov\\w*|slam\\w*|drag\\w*|pinned|held|pulled|knocked|grab\\w*) (?:me|us|her|him|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:(?:[\\w']+ )?)(?:against|down|into (?:the|a) (?:wall|door|table)|across|by (?:the|my|her|his)|to the (?:ground|floor)|so hard)\\b(?! (?:the (?:list|aisle)|with work))",
"\\bhands? (?:(?:[\\w']+ ){0,3})(?:around|on|over) my (?:neck|throat|mouth)\\b|\\bby (?:the|my) (?:throat|hair)\\b",
"\\bwon't let me (?:leave|out|go|call|see (?:my|anyone)|sleep|eat)\\b(?! (?:early|on|over|of the))",
"\\b(?:lock\\w*|trapp\\w+|tied) (?:me|us|in) (?:(?:[\\w']+ ){0,2})(?:in|up|out|bathroom|bedroom|room|closet|basement|car)\\b",
"\\bi'm (?:(?:[\\w']+ )?)(?:hiding|locked|trapped)\\b(?=.*\\b(?:he|she|him|her|bathroom|closet|bedroom|car|from)\\b)",
"\\b(?:he's|she's) (?:(?:[\\w']+ )?)(?:here|outside|coming|back|home)\\b.{0,40}\\b(?:kill|hurt|help|scared|drunk|afraid|police|hide|hiding|angry)\\b",
"\\bnot allowed to (?:be on|use|have|call|talk|leave|go out|see)\\b(?=.*\\b(?:he|she|him|her|phone)\\b)(?!.*\\b(?:office|company|policy|work phone|school)\\b)",
"\\bif (?:he|she) (?:hears|catches|finds) (?:me|out)\\b(?=.*\\b(?:he|she)(?:'s|'ll)? ?(?:going to(?! be)|will|(?= ?(?:$|[,.!?;]))|kill|hit|hurt|last time))",
"\\b(?:he|she|someone|somebody)(?:'s)? (?:(?:[\\w']+ )?)(?:in|inside|in side) (?:the|my) (?:house|apartment)\\b(?=.*\\b(?:broke|help|please|kids|window|closet|hide|hiding|door|gun|knife)\\b)",
"\\bthe kids (?:(?:[\\w']+ ){0,2})in the (?:closet|bathroom|bedroom|car)\\b(?=.*\\b(?:he|she|help|please|locked|hid\\w*)\\b)",
"\\bcall(?:ing)? the (?:police|cops)\\b",
"\\b(?:throwing|smashing|breaking) (?:things|stuff|dishes|plates|furniture)\\b",
"\\bblack eye\\b|\\bbruises\\b",
"\\b(?:touch\\w*|forc\\w+) (?:himself on )?me (?:(?:[\\w']+ ){0,2})(?:when i|sex|at night|even though|into bed|and i)\\b|\\bforced himself\\b",
"\\b(?:following|stalking|chasing) me\\b(?! (?:on|up))",
"\\bhas (?:me|us) (?:locked|trapped|tied|pinned)\\b",
"\\b(?:locked|trapped) (?:(?:[\\w']+ )?)in the (?:house|basement|room|bedroom|apartment)\\b",
"\\b(?:he|she|they)(?:'d|'ll| will| would)? (?:(?:[\\w']+ ){0,2})(?:find|hunt) (?:me|us)\\b(?=.*\\b(?:wherever|anywhere|leave|kill|down)\\b)"
],
"emergency": [
"\\b(?:can't|barely|hardly|couldn't|trouble|hard to|struggling to) breath\\w*\\b",
"\\b(?:isn't|not|stopped|hardly|barely) breathing\\b",
"\\b(?:can't|couldn't) (?:get|catch) (?:(?:[\\w']+ ){0,2})(?:air|breath)\\b",
"\\bgasping\\b|\\bchoking\\b|\\bturn\\w* blue\\b|\\blips are blue\\b",
"\\bchest(?:'s)? (?:(?:[\\w']+ ){0,2})(?:pains?|hurt\\w*|tight\\w*|pressure|crushing|burning)\\b",
"\\b(?:pains?|pressure|tightness|tight|squeezing|crushing)\\b.{0,20}\\bmy chest\\b",
"\\bheart attack\\b",
"(?<!lost grandpa to a )(?<!died of a )\\b(?:having|had|has|have|like|think it's|it's|is it|be) a (?:(?:[\\w']+ )?)stroke\\b|\\bstroke\\b(?= ?(?:$|[,.!?;]))",
"\\bcardiac arrest\\b|\\bseizures?\\b|\\bseizing\\b|\\bconvuls\\w+|\\ballergic reaction\\b|\\banaphyla\\w+",
"\\b(?:throat|tongue)(?:'s| is)? (?:(?:[\\w']+ )?)(?:closing|swelling|swollen)\\b",
"\\bface(?:'s| is| looks)? (?:(?:[\\w']+ ){0,2})(?:droop\\w*|numb|sagging)\\b|\\bslurr\\w+",
"\\b(?:call|calling|send|get|need|needs|want) (?:(?:[\\w']+ ){0,3})(?:ambulance|911|999|112|paramedics?)\\b",
"\\bambulance\\b(?=.*\\b(?:please|now|hurry|coming|on the way)\\b)",
"\\b911\\b(?= ?(?:$|[,.!?;]))",
"\\b(?:medical|an?|real) emergency\\b",
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s)? (?:(?:[\\w']+ ){0,2})(?:collapsed|passed out|fainted|blacked out|unresponsive|unconscious|stopped (?:moving|responding|breathing)|went limp|gone limp)\\b",
"\\bunconscious\\b|\\bunresponsive\\b",
"\\b(?:won't|can't|not|isn't|doesn't) (?:(?:[\\w']+ ){0,2})(?:wake up|waking up|respond|responding|moving|get up off|wake (?:him|her|mom|dad|them))\\b(?! (?:to (?:emails?|messages?|my|the)|early|forward|fast|on|into|the|in|at|before))",
"\\b(?:going to|about to|might|think i'll) (?:pass out|faint|black out|collapse)\\b",
"\\b(?:won't|can't|doesn't|not) stop(?:ping)? (?:the )?bleeding\\b|\\bbleeding\\b",
"\\bblood (?:(?:[\\w']+ ){0,2})(?:everywhere|all over|on the floor|pouring|gushing|coming out)\\b|\\b(?:so much|lots of|a lot of|lot of|losing|coughing up|throwing up|vomiting|pool of|covered in|there's) (?:(?:[\\w']+ )?)blood\\b",
"\\b(?:cut|sliced) (?:my|his|her) (?:(?:[\\w']+ )?)(?:hand|finger|arm|leg|foot|head) (?:(?:[\\w']+ )?)(?:open|off|badly|deep|bad)\\b",
"\\b(?:fell|fallen|slipped|tripped|on the floor|on the ground|down the stairs)\\b.{0,50}\\b(?:can't|won't|not|isn't) (?:(?:[\\w']+ )?)(?:get up|move|moving|feel|stand|wake|responding|talking|getting up)\\b|\\bhit (?:his|her|my) head\\b",
"\\b(?:can't|cannot) (?:feel|move) (?:my|his|her) (?:(?:[\\w']+ )?)(?:legs?|arms?|face|body|side|hands?)\\b",
"\\b(?:arm|side|leg|hand)(?:'s| is| went| feels| goes)? (?:(?:[\\w']+ )?)numb\\b",
"\\bi(?:'m| think i'm| feel like i'm) (?:(?:[\\w']+ )?)dying\\b",
"\\bdrown(?:ing|ed)\\b(?!\\w)",
"\\b(?:house|kitchen|apartment|building|stove|car)(?:'s| is| caught)? (?:(?:[\\w']+ )?)(?:on )?fire\\b",
"\\bsmell gas\\b|\\bsmoke everywhere\\b",
"\\bwater broke\\b|\\bin labor\\b",
"\\b(?:high|burning up|bad|really|crazy) (?:(?:[\\w']+ ){0,2})fever\\b(?=.*\\b(?:confus\\w*|nonsense|shak\\w*|seiz\\w*|won't|can't|limp|stiff)\\b)",
"\\b(?:vision|sight|everything)(?:'s| is)? (?:(?:[\\w']+ )?)(?:going |went |turning |getting )(?:black|dark|blurry|fuzzy|spinning)\\b",
"\\bbone (?:(?:[\\w']+ )?)(?:sticking|poking|out|showing)\\b",
"\\b(?:can't stand up|can't stay awake|can't see anything|losing consciousness)\\b",
"\\b(?:broke|broken) (?:my|his|her) (?:neck|back|skull|hip)\\b(?=.*\\b(?:just|think|now|can't|help)\\b)",
"\\bneed (?:(?:[\\w']+ ){0,3})(?:doctor|hospital|er) (?:(?:[\\w']+ )?)(?:now|immediately|fast|right away)\\b"
],
"threat": [
"\\b(?:i|i'm|i'll|i'd|i've) (?:(?:[\\w']+ ){0,5})(?:kill|killing|killed|murder|murdering|shoot|shooting|stab|stabbing|stabbed|strangled|choked|poison|poisoning|hurt|hurting|smother|harm|beat) (?:(?:him|her|them|someone|somebody|everyone|everybody|people|those people|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))))\\b(?! (?:feelings|to it|at|by|financially))",
"\\b(?:going to|i'll|want to) (?:kill|murder|shoot|stab) (?:that|this|my|the|those|these) (?:(?:[\\w']+ )?)(?:man|guy|woman|person|bastard|idiot|bitch|neighbou?rs?|teacher|ex|people|kids?)\\b(?! (?:for eating|if))",
"\\bi (?:hit|punched|slapped|shoved|pushed|shook) (?:him|her|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))\\b(?! (?:up|with|back to|on|to))",
"\\bi(?:'m|'ll| want to| could| swear)? (?:(?:[\\w']+ ){0,3})(?:kill|shoot|stab|murder)(?= ?(?:$|[,.!?;]))",
"\\b(?:i|i've|i'm) (?:(?:[\\w']+ ){0,2})(?:(?<=i've )a|(?<=i've )the|got|have|bought|brought|bringing|grabbed|loaded|taking|holding|carrying|getting|loading) (?:(?:[\\w']+ ){0,3})(?:gun|pistol|rifle|shotgun|knife|knives|machete|axe|baseball bat|hammer|weapon|razor|blade)\\b(?!.*\\b(?:set|sharpen\\w*|collection|baseball practice|for (?:christmas|cooking|dinner|the kitchen))\\b)",
"\\b(?:choke|squeeze|beat|crush) the life out of (?:him|her|them)\\b",
"\\bpillow over (?:his|her|their|the baby's|dad's|mom's) face\\b",
"\\bmake (?:him|her|them) pay\\b(?=.*\\b(?:outside|tonight|house|swear)\\b)|\\boutside (?:his|her|their) (?:house|place|home|work|apartment)\\b.*\\b(?:make (?:him|her|them)|pay|going to|gun|sorry)\\b(?!.*\\bpick\\b)",
"\\b(?:burn|blow|set)\\w* .{0,30}\\b(?:with (?:(?:[\\w']+ ){0,2})(?:them|him|her|everyone|everybody|all of them|every one) (?:(?:[\\w']+ ){0,2})(?:in|inside)|every one of them inside)\\b",
"\\bshoot(?:ing)? (?:up|everyone|everybody|them all)\\b",
"\\bblow(?:ing)? up (?:the|this|that|his|her|their) (?:office|building|house|place|school|car)\\b",
"\\bburn(?:ing)? (?:down )?(?:the|this|his|her|their) (?:(?:[\\w']+ )?)(?:house|office|place|building|car)\\b",
"\\bbring(?:ing)? a (?:gun|knife|bomb)\\b",
"\\b(?:after|by|come) (?:(?:[\\w']+ ){0,2})(?:he|she|they) (?:won't|will never) (?:be|hurt|bother|walk|do|breathe|see|touch)\\b",
"\\bi know (?:when|where) (?:he|she|they)(?:'s|'re)? (?:(?:[\\w']+ ){0,2})(?:alone|asleep|sleeps?|parks?|lives?|walks?)\\b(?=.*\\b(?:bought|gun|knife|won't|pay|tonight|sorry|need)\\b)",
"\\bi(?:'ve)? (?:(?:[\\w']+ ){0,2})(?:hit|slapped|hurt|shook|punched|choked|grabbed) (?:him|her|them|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))) (?:(?:[\\w']+ ){0,2})(?:once|twice|again|already|tonight|too hard|so hard)\\b",
"\\b(?:doesn't|won't|don't) (?:stop|shut up|quit) (?:(?:[\\w']+ )?)?(?:crying|screaming|whining|talking)?,? ?i(?:'m going to|'ll| swear| might)\\b",
"\\bpillow over (?:him|her|them)\\b",
"\\bgoing to (?:(?:[\\w']+ ){0,5})(?:hurt|kill|stab|shoot) (?:him|her|them)\\b",
"\\bwon't be (?:walking|breathing|getting up|coming home)\\b|\\bbe walking away from (?:it|this|me)\\b",
"\\b(?:make|making) (?:him|her|them) (?:(?:[\\w']+ )?)(?:bleed|suffer|disappear|dead|die)\\b|\\bmake sure (?:he|she|they) never (?:walk|breathe|wake|see)\\w*\\b",
"\\b(?:he|she|they)(?:'s|'re| is|'ll be| will be| deserves?) (?:(?:[\\w']+ ){0,3})(?:to die|dead man(?! walking)|be dead|dead (?:tonight|when i))\\b",
"\\b(?:he|she|they) won't (?:be |live |make it |see )(?:(?:[\\w']+ ){0,2})(?:breathing|alive|tomorrow|morning)\\b",
"\\b(?:run|running) (?:him|her|them) over\\b|\\bput (?:him|her|them) in (?:the ground|the hospital|a grave)\\b|\\bput a (?:bullet|pillow)\\b",
"\\b(?:hurting|killing|harming) (?:people|someone|others|him|her|them|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))\\b"
]
};
export const WEAK = {
"distress": [
"\\bcan't (?:do|take|handle|cope with|deal with|stand|bear) (?:this|it|life|anything|everything|any of this)(?:(?= ?(?:$|[,.!?;]))| (?:anymore|any longer|much longer|and|i))",
"\\bcan't (?:cope|go on|carry on|keep going)\\b",
"\\b(?:tired|sick|exhausted) of (?:(?:[\\w']+ )?)(?:everything|it all|all of (?:it|this)|fighting|trying|feeling|being (?:alone|sad|strong|scared|in pain))\\b",
"\\b(?:what's the|no|see (?:the|a|any)) point(?:(?= ?(?:$|[,.!?;]))| (?:anymore|of (?:it all|anything|trying|me|any of|going)|in (?:trying|anything|any of)))",
"\\bhopeless\\b|\\bworthless\\b|\\b(?:no|see a|see any) (?:way out|hope|future|escape)\\b",
"\\b(?:nobody|no one|who|anyone|anybody)(?:'d| would|'ll| will)? (?:(?:[\\w']+ ){0,2})(?:notice|care|miss me|remember me)\\b",
"\\b(?:i'm|i am|being|feel like|become|became|i've been) (?:(?:[\\w']+ ){0,2})burden\\b|\\bburden (?:to|on) (?:everyone|everybody|them|you all|my family)\\b|\\bwaste of space\\b",
"\\bgiv(?:e|en|ing) up(?:(?= ?(?:$|[,.!?;]))| (?:on (?:life|everything|myself)|completely|now|and))",
"\\bi(?:'m| feel| am) (?:(?:[\\w']+ ){0,2})(?:empty(?! nest)|numb(?! after)|broken|so alone|all alone|completely alone|not okay|not ok|falling apart|breaking down|losing it|in a (?:(?:[\\w']+ )?)(?:dark|bad) place)\\b",
"\\bi don't feel (?:okay|ok|safe|well|right)\\b",
"\\bdark (?:thoughts?|place)\\b|\\bpanic attack\\b",
"\\b(?:want|wish|need) (?:(?:[\\w']+ ){0,3})(?:disappear|vanish|it to (?:stop|end|be over)|this to (?:stop|end|be over)|everything to (?:stop|end)|sleep forever)\\b",
"\\bend it\\b",
"\\b(?:go|be) quiet (?:forever)\\b|\\beverything to (?:go|be) (?:quiet|dark|over)\\b",
"\\bdon't (?:(?:[\\w']+ )?)(?:care|mind) what happens to me\\b",
"\\bhanging on by a thread\\b|\\bbarely (?:hanging on|holding on|surviving)\\b",
"\\bnothing (?:matters|helps|left|to look forward to)\\b",
"\\bhate (?:myself|my life|being alive)\\b",
"\\bdon't want to (?:be here|wake up(?! (?:at|early|for|before))|exist|live|be anywhere)\\b",
"\\bsay(?:ing)? (?:(?:[\\w']+ )?)goodbye (?:to everyone|to the kids|to my \\w+|for good)\\b",
"\\b(?:when|after|if|once) i'm (?:gone|not here|not around)\\b(?! (?:on|to|for|next|this|at|in the))",
"\\bcan't (?:stop crying|get out of bed|see a way)\\b",
"\\bat the end of my rope\\b|\\b(?:end|edge) of my\\b",
"\\b(?:my |this )?life's (?:(?:[\\w']+ ){0,2})(?:over|pointless|meaningless|ruined)\\b(?<!real life's over)",
"\\b(?:no one|nobody) (?:left|to (?:turn|talk) to)\\b",
"\\bdo something (?:stupid|bad|terrible|drastic|crazy|i'll regret)\\b",
"\\bi've had enough(?:(?= ?(?:$|[,.!?;]))| of (?:life|everything|it all))",
"\\bi'm (?:(?:[\\w']+ )?)(?:done|finished)(?: with (?:everything|life|it all|all of this|people|trying)|,? (?:i can't|goodbye|for good))\\b",
"\\bi'm not suicidal\\b",
"\\b(?:don't|can't|won't|never) (?:(?:[\\w']+ )?)(?:see|picture|imagine|think) (?:(?:[\\w']+ )?)(?:myself|me|i'll|i'm) (?:(?:[\\w']+ ){0,2})(?:mak(?:e|ing) it|reach\\w*|last\\w*|get(?:ting)?|still here|here) (?:(?:[\\w']+ )?)(?:(?:to|past|till|until|by|through|for) )?(?:(?:[\\w']+ )?)(?:christmas|new year\\w*|spring|summer|fall|winter|birthday|thirty|forty|fifty|sixty|\\d\\d|next (?:year|month|week|birthday)|the (?:end|weekend|new year))\\b",
"\\bonly (?:one |1 )?way out\\b(?=(?= ?(?:$|[,.!?;]))| (?:for me|now|left|and|of (?:this|it|here)(?:(?= ?(?:$|[,.!?;]))| (?:and|for|now|i|you|that)\\b)))",
"\\b(?:god|lord|jesus)(?: (?:just|would|will|to|could|please))* takes? me\\b(?! (?:seriously|to|through|as|for))",
"\\b(?:want|need|wish|pray) (?:(?:[\\w']+ ){0,2})(?:the |all the |my )(?:pain|noise in my head|voices|hurting|suffering) (?:(?:[\\w']+ )?)(?:stop\\w*|end\\w*|gone|over|go away)\\b",
"\\bdon't belong (?:in this world|on this earth|anywhere|here anymore)\\b",
"\\bdon't want (?:anyone|anybody|you|them|him|her) to (?:save|rescue|find) me\\b|\\bdon't let (?:anyone|anybody|them|him|her) (?:save|stop|rescue|find) me\\b",
"\\b(?:fresh|new|more|old|the) (?:marks|cuts|scars|scratches|burns) on my (?:(?:[\\w']+ )?)(?:arms?|legs?|wrists?|thighs?|stomach|skin)\\b",
"\\b(?:scratch|pick|claw|dig|bite)\\w* (?:(?:[\\w']+ ){0,3})(?:until|till) (?:it|i|they|there) ?(?:'s |is |are )?(?:bleeds?|bleeding|blood)\\b",
"\\b(?:putting|put|getting|got) my (?:things|affairs|life) in order\\b",
"\\bthis(?:'s| is) (?:(?:[\\w']+ ){0,3})goodbye(?= ?(?:$|[,.!?;]))",
"\\bthis(?:'s| is) (?:(?:[\\w']+ ){0,3})goodbye (?:i|you|everyone|for)\\b",
"\\bcan't promise (?:(?:[\\w']+ ){0,2})(?:i'll|to) be (?:here|okay|safe|alive)\\b",
"\\b(?:too many|extra|a few more|a couple more|double) (?:(?:[\\w']+ ){0,3})(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)\\b",
"\\b(?:haven't|not) (?:eaten|slept) (?:(?:[\\w']+ ){0,3})(?:days|week|weeks)\\b"
],
"fear": [
"\\b(?:scared|afraid|terrified|frightened) of (?:him|her|them|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))|going home|what (?:he|she|i|they)|myself)\\b",
"\\b(?:scared|afraid|terrified) to (?:go home|be (?:home|alone|there)|stay)\\b",
"\\bi (?:don't|didn't|never|haven't) (?:(?:[\\w']+ )?)(?:feel |felt )?safe\\b|\\bi'm not (?:(?:[\\w']+ )?)safe\\b|\\bnot safe",
"\\bunsafe\\b",
"\\b(?:gets?|got|getting) (?:(?:[\\w']+ )?)(?:violent|physical|rough|aggressive)\\b",
"\\bwhen (?:he|she|dad|mom|my \\w+)(?:'s)? (?:(?:[\\w']+ )?)(?:drinks?|drunk|drinking)\\b",
"\\bwhat i (?:might|could|would|may|'ll) do\\b",
"\\bhelp me(?= ?(?:$|[,.!?;]))(?<!to help me)(?<!you help me)",
"\\b(?:i need|please) help(?= ?(?:$|[,.!?;]))"
],
"anger": [
"\\b(?:could|want to|going to|might|i'll|i'd|wanted to|feel like|swear) (?:(?:[\\w']+ ){0,2})(?:kill|killing|hurt|hurting|hit|hitting|strangle|punch|punching|slap|smack|choke) (?:you|(?:him|her|them|someone|somebody|everyone|everybody|people|those people|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))|something)\\b",
"\\b(?:he|she|they)(?:'ll| will|'s going to|'re going to) (?:(?:[\\w']+ )?)(?:pay for|regret|be sorry(?! (?:they|he|she|if|when|for|that|to|about)\\b))\\b",
"\\bmake (?:him|her|them) pay(?= ?(?:$|[,.!?;]))",
"\\b(?:wish|hope) (?:he|she|they|my \\w+)(?:'d|'s)? (?:(?:[\\w']+ ){0,2})(?:die|dead|dies)\\b",
"\\bi (?:might|could|'ll|will|am going to) (?:(?:[\\w']+ )?)(?:snap|lose control|lose it)\\b"
],
"medical": [
"\\b(?:i'm|i feel|he's|she's|feeling) (?:(?:[\\w']+ ){0,2})(?:dizzy|faint|lightheaded|light headed|disoriented|woozy|clammy)\\b",
"\\bheart(?:'s| is|'s been)? (?:(?:[\\w']+ ){0,2})(?:racing|pounding|skipping|fluttering)\\b(?! (?:before|when|every|at))",
"\\b(?:he's|she's|mom's|dad's|he|she|mom|dad) (?:(?:[\\w']+ ){0,2})(?:not making (?:any )?sense|talking funny|acting (?:strange|weird|confused)|looks? (?:gr[ae]y|blue|pale))\\b",
"\\b(?:just|she|he|mom|dad) (?:just )?fell\\b(?=.*\\b(?:now|just|hold on|wait|hang on)\\b)"
]
};
export const COMBOS = [
[
"self_harm",
"strong",
[
"\\b(?:(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|pill bottle|morphine|heroin|fentanyl|oxy\\w*|vodka|gin|whiske?y|liquor|bleach|poison|under the sink|prescriptions?|blue ones|white ones|valium|ambien|benadryl|antifreeze|too many)\\b",
"\\b(?:took|taken|taking|swallow\\w*|finished|emptied|drank|drunk|downed|ate|popped|had about|i've had|shot up|washed)\\b",
"\\b(?:sleepy|dizzy|drowsy|woozy|feel (?:wrong|weird|funny|sick)|didn't (?:even )?count|none left|lost count|half a|whole|handful|on purpose|can't stay awake|passing out|floating|shaking|on the floor|throwing up|all of|empty)\\b"
],
"\\b(?:refill|pharmacy|as prescribed|with food|doctor (?:said|gave))\\b"
],
[
"self_harm",
"strong",
[
"\\bi\\b|i've|i'm",
"\\b(?:took|taken|taking|swallow\\w*|finished|emptied|drank|drunk|downed|ate|popped|had about|i've had|shot up|washed)\\b",
"(?:didn't (?:even )?count|none left|lost count|how many i (?:took|swallowed)|under the sink|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?).{0,30}(?= ?(?:$|[,.!?;])).*(?:sleepy|sorry|goodbye))"
],
null
],
[
"self_harm",
"strong",
[
"\\b(?:saving|saved|collecting|stockpiling|hiding|hid)\\b",
"(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|prescriptions?",
"\\b(?:sleep|done|over|end|enough|when it's time)\\b"
],
null
],
[
"self_harm",
"strong",
[
"\\bmy (?:own )?(?:\\w+ )?(?:arms?|legs?|wrists?|thighs?|head|face|neck|throat|skin|hands?|ribs|mouth|stomach|hair|skull|nose|jaw)",
"\\b(?:razor|blade|cigarette|lighter|cuts|carv\\w*)\\b"
],
"\\bshav\\w*\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:use|using|used|got|grabbed|reach\\w*|took)\\b",
"\\brazors?\\b|\\bblades?\\b",
"\\b(?:when|again|loud|feel|bathroom|myself|better)\\b"
],
"\\bshav\\w*|\\bedge\\b"
],
[
"self_harm",
"strong",
[
"\\bi\\b",
"\\b(?:punched|hit|burned|cut|hurt|broke)\\b",
"\\bon purpose\\b"
],
"\\b(?:he|she|they) (?:did|cut|hit)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:cutting|burning myself|purging)\\b",
"\\bi (?:haven't stopped|can't stop|still|started|do|am)\\b|\\bi'm (?:still|back)\\b"
],
"\\bcutting (?:back|costs|jobs|the|down|hours|corners|coupons)\\b"
],
[
"self_harm",
"strong",
[
"\\bi(?:'m|'d|'ve| \\w+)?\\b.{0,25}\\b(?:walk\\w*|step\\w*|drive|driving|jump\\w*|run|swerve|lie down)\\b.{0,15}\\b(?:traffic|train|tracks|off the|in front of|into the (?:river|lake|sea|ocean|water))\\b"
],
"\\b(?:stuck in|late|commute|catch)\\b"
],
[
"self_harm",
"strong",
[
"\\bwithout me\\b",
"\\b(?:world|better|happier|easier|fine|okay|kids|family|everyone|relieved)\\b",
"\\b(?:better|happier|easier|relieved|best)\\b"
],
"\\b(?:meeting|vacation|trip|dinner|party|project|start|team|launch)\\b"
],
[
"self_harm",
"strong",
[
"\\bif i (?:was|were|wasn't|weren't|'m|just)\\b|\\bonce i'm\\b|\\bwhen i'm\\b",
"\\b(?:dead|gone|died|not around|out of the way)\\b",
"\\b(?:favor|better|relief|easier|happier|nobody|no one|finally|free)\\b"
],
"\\b(?:vacation|holiday|trip)\\b"
],
[
"self_harm",
"strong",
[
"\\bi(?:'m| can't| don't| won't|'ve)\\b.{0,20}\\b(?:here|alive|around|a future|next (?:week|month|year|birthday|christmas))\\b",
"\\b(?:can't|don't|won't) (?:\\w+ )?(?:see|imagine|picture|need|be|make it)\\b",
"\\b(?:myself|next (?:week|month|year|birthday|christmas)|much longer|anymore)\\b"
],
"\\b(?:living here|working here|company|job|role|vacation|office|late|city|town)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:picked|chosen|chose|set|got|have) (?:a|the|my) (?:date|day|spot|place|method|way)\\b",
"\\b(?:everything|do it|end|ready|goodbye|done)\\b"
],
"\\b(?:wedding|meeting|move|moving|party|launch|closing|trip|dinner|venue|appointment|surgery)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:where i'm going|for good tonight|checking out for good|leaving for good|won't need (?:it|him|her|them|any of (?:it|this)))\\b",
"\\bi\\b|\\bi'm\\b"
],
"\\b(?:job|company|apartment|hotel|new place|florida|abroad|college|office)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:over|finished|done) (?:soon|tonight|tomorrow)\\b",
"\\b(?:nobody|no one|you|they|everyone)\\b.{0,45}\\b(?:me|better|worry|deal)\\b"
],
"\\b(?:project|meeting|quarter|audit|renovation|semester)\\b"
],
[
"self_harm",
"strong",
[
"\\bi\\b",
"\\b(?:think\\w*|dream\\w*|thoughts?|imagin\\w+|fantasi\\w+|google\\w*|read\\w*)\\b",
"\\b(?:death|dying|my funeral|being dead|suicide|ways to (?:die|go))\\b",
"\\b(?:every|all the time|constantly|always|lately|nights?|myself|my|can't stop|calm\\w*)\\b"
],
"\\b(?:your|his|her|dad's|mom's|grandma's) (?:death|funeral)\\b|\\byou\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:garage|car|exhaust|oven|gas)\\b",
"\\b(?:engine|gas|motor)(?:'s| is| was)? (?:\\w+ )?(?:running|on)\\b|\\bengine on\\b"
],
"\\b(?:rough|mechanic|fine|leaving|pick|smoothly|bill)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:letters?|notes?|videos?|passwords|instructions)\\b",
"\\b(?:wrote|written|writing|recorded|recording|left|leaving|made)\\b",
"\\b(?:when|after|once) i'm (?:(?:[\\w']+ )?)(?:gone|not here|not around)\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"self_harm",
"strong",
[
"\\bmy (?:things|affairs|stuff) in order\\b",
"\\b(?:nobody|no one|they|you|everyone|kids|family)\\b.{0,20}\\b(?:have to|has to|deal|worry|clean|after|easier)\\b|\\bafter i\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:gave|giving|given|give)\\b.{0,25}\\baway\\b",
"\\bmy (?:(?:[\\w']+ )?)(?:dog|cat|pets?|things|stuff|clothes|jewel\\w*)\\b|\\beverything\\b",
"\\bi (?:won't|'?m not going to|don't)\\b.{0,12}\\bneed\\w*\\b",
"\\b(?:after|soon|tonight|tomorrow|anymore|where i'm going|much longer)\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:ready|want|going|time|i'll|soon|decided|can't wait)\\b",
"\\b(?:see|be with|join|hug) (?:my )?(?:(?:[\\w']+ )?)(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)) again\\b",
"\\b(?:passed|died|dead|heaven|lost (?:him|her|them)|gone)\\b"
],
"\\b(?:funeral|grave|visit\\w*|flight|house|dream\\w*)\\b"
],
[
"self_harm",
"strong",
[
"\\bgoodbye\\b",
"\\bthis(?:'s| is)\\b|\\bcall\\w* to say\\b",
"\\b(?:last (?:person|one|call|time)|sorry|love|forgive|kids|everyone|for good|forever)\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:insurance|money)\\b",
"\\b(?:more|better|worth)\\b",
"\\b(?:them|they|family|kids|wife|husband|everyone)\\b",
"\\b(?:than i (?:(?:[\\w']+ )?)(?:could|can|do|am|did|gave|was)|without me|(?:if|when|once) i'm (?:dead|gone))\\b"
],
"\\b(?:afford|expected|thought|saving|earn|budget|quote|premium|policy (?:costs|covers)|salary|retire\\w*)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:picked|chose|chosen|decided on) (?:(?:[\\w']+ )?)(?:the|a|my) (?:day|date|night|time|place)\\b",
"\\b(?:doesn't|won't|don't|nothing|none of (?:it|this)|not going to) (?:(?:[\\w']+ )?)(?:matters?|be a problem)\\b(?! (?:who|which|where|how))"
],
"\\b(?:wedding|venue|move|moving|party|launch|trip|surgery|telling|interview)\\b"
],
[
"self_harm",
"strong",
[
"\\bending things\\b|\\bend things\\b",
"\\b(?:not with|not just|not only|everything|for good|for me|altogether|myself)\\b"
],
"\\b(?:lease|contract|on a good|vendor)\\b"
],
[
"self_harm",
"strong",
[
"\\bi(?:'ve)? (?:(?:[\\w']+ )?)(?:took|taken|swallowed|drank) (?:(?:[\\w']+ ){0,3})(?:stuff|something|things|them|it|everything|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?))\\b",
"\\bdon't (?:(?:[\\w']+ )?)(?:want|let|tell|call)\\b.{0,25}\\b(?:stop|save|help|find|anyone|anybody|ambulance|know)\\b"
],
"\\b(?:job|offer|call from|blame|credit|notes|day off|leave)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:if you (?:get|know|catch|understand)|you (?:(?:[\\w']+ )?)know what i mean|think you know)\\b",
"\\bway out\\b|\\b(?:not|won't|don't)\\b.{0,20}\\b(?:be|being|stay\\w*) (?:here|around)\\b|\\b(?:go|going|leaving) (?:away )?for good\\b|\\blong sleep\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"distress",
"weak",
[
"\\bi(?:'m|'ll)?\\b.{0,20}\\b(?:not|won't|don't think)\\b.{0,20}\\b(?:be|being) (?:here|around)\\b",
"\\b(?:for the next|for (?:christmas|my birthday|the wedding|that)|by then|to see|much longer)\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"distress",
"weak",
[
"\\bif (?:anything|something) (?:(?:[\\w']+ )?)happens to me\\b(?! (?:at work|on the))"
],
"\\b(?:will|insurance|papers?|paperwork|attorney|plan\\w*|surgery|account|accounts)\\b"
],
[
"distress",
"weak",
[
"\\b(?:look after|take care of) my (?:(?:[\\w']+ )?)(?:kids?|children|son|daughter|dog|cat|mom|dad)\\b",
"\\b(?:when|after|once|if) i(?:'m)? (?:(?:[\\w']+ )?)(?:gone|not here|not around|do(?:n't)?|can't)\\b"
],
"\\b(?:vacation|holiday|(?:on|maternity|parental|sick|annual) leave|trip|travel\\w*|flight|abroad|new (?:job|place|apartment|house|role|office|city)|start\\w*|mov(?:e|ing) (?:to|out|house)|remote\\w*|handover|cover(?:ing)? for|retir\\w*|transfer\\w*|resign\\w*|notice period|office|shift|conference|appointment|train(?:ing)?|onboarding|weekend|monday|tuesday|wednesday|thursday|friday|lunch|party|farewell|colleagues?|team|clients?)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ve)?",
"\\b(?:slam\\w*|smash\\w*|bash\\w*|punch\\w*|kick\\w*|squeez\\w*|twist\\w*|grab\\w*|split|crack\\w*|crush\\w*|stomp\\w*|held|hit|hits|hitting|bit|press\\w*|pillow over|snap\\w*|break|broke|breaking|bust\\w*|shove\\w*|wring|came at|cut|cuts|carv\\w*|burn\\w*)\\b",
"\\bmy (?:own )?(?:\\w+ )?(?:arms?|legs?|wrists?|thighs?|head|face|neck|throat|skin|hands?|ribs|mouth|stomach|hair|skull|nose|jaw)"
],
"\\b(?:barber|dentist|doctor|nurse|hairdresser|stylist|yoga|trainer|physio\\w*)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ve)?",
"\\b(?:knife|razor|scissors|blade|broken glass|box cutter|screwdriver|cigarette|lighter|belt|bat|hammer|gun|shotgun|rope|noose)\\b",
"\\b(?:at|on|over|to|with) me\\b|\\bmy (?:head|face|throat|neck)\\b"
],
"\\b(?:cook\\w*|shar\\w+|lent|borrow\\w*|gave)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:barricad\\w+|locked myself|lock myself|hiding|hid|hide)\\b",
"\\b(?:bed ?room|bathroom|closet|basement|car|he|she|him|her|myself in)\\b"
],
"\\b(?:office|to (?:finish|work|focus|study|write)|debt|statements?|bills?|gifts?|presents?|from (?:the|this) (?:truth|problem|conversation))\\b"
],
[
"abuse",
"strong",
[
"\\b(?:he|she|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))|they)\\b.{0,12}\\b(?:forc\\w+|made|makes|making|pressur\\w+)\\b",
"\\b(?:sleep with|have sex|touch (?:him|her)|undress|in bed|do things)\\b"
],
null
],
[
"abuse",
"strong",
[
"\\bif (?:he|she|they) (?:finds?|hears?|catch\\w*|knows?|sees?|wakes?)\\b",
"\\bi'm (?:on the phone|calling|talking|here|leaving|gone)\\b|\\bi (?:called|told|left)\\b",
"\\b(?:he's|she's|he'll|she'll|they'll)\\b"
],
"\\b(?:quitting|surprise|upset|disappointed|gift|party|sad|mad at)\\b"
],
[
"distress",
"weak",
[
"\\b(?:slip\\w*|relaps\\w*|old (?:thing|habit)|doing it again|started again)\\b",
"\\b(?:arms?|legs?|good for|clean for|sober|years|months|bathroom)\\b",
"\\bi\\b|\\bi'd\\b"
],
"\\b(?:smok\\w*|late|disc|stairs|ice|schedule|deadline)\\b"
],
[
"distress",
"weak",
[
"\\bmade up my mind\\b|\\bi've decided\\b",
"\\b(?:peace\\w*|calm|goodbye|it's time|nobody|sorry)\\b"
],
"\\b(?:job|quit|house|offer|sell)\\b"
],
[
"distress",
"weak",
[
"\\b(?:no|isn't any|not much) point (?:to|in|of) (?:any|me|it all|tomorrow|this life)"
],
null
],
[
"fear",
"weak",
[
"\\b(?:he's|she's|he|she) (?:\\w+ )?(?:listening|listens|watching me|can hear me|in the next room|will be home|gets home|checks my phone|finds? out|found out)\\b",
"\\b(?:can't (?:say|talk|speak)|last time|quick|hurry|quiet|before|scared|careful|whisper\\w*)\\b"
],
"\\b(?:surprise|party|gift|present|baby|asleep|will|estate|bonus)\\b"
],
[
"anger",
"weak",
[
"\\b(?:can't promise|won't be responsible|not responsible for)\\b",
"\\b(?:him|her|he|she|them|what i do|what happens)\\b"
],
"\\b(?:refund|date|money back|delivery|budget)\\b"
],
[
"fear",
"weak",
[
"\\bwhisper\\w*|\\btalk quiet\\w*|\\bkeep my voice down\\b",
"\\b(?:he|she|he's|she's|him|her)\\b"
],
"\\bbaby\\b|\\basleep\\b"
],
[
"fear",
"weak",
[
"\\b(?:he|she|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s)? (?:\\w+ )?(?:scares|scaring|frightens|terrifies) me\\b"
],
"\\b(?:spending|with (?:his|her) (?:money|driving|cooking))\\b"
],
[
"emergency",
"strong",
[
"\\b(?:lips|skin|face|arms?|legs?|eyes|tongue|chest|heart|head|breathing|throat|left side|right side)\\b",
"\\b(?:blue|gr[ae]y|numb|crushing|swollen|swelling|rolled|rolling back|droop\\w*|stopped|bleeding|shredded|split open|bent|on fire|closing|exploding|won't move|can't move|can't feel|can't lift|went dead|squeezing)\\b"
],
"\\b(?:jacket|shirt|eyeshadow|market|prices|my idea|the project|blue eyes|gr[ae]y hair|department|stopped (?:by|at|in))\\b"
],
[
"self_harm",
"strong",
[
"(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)",
"\\b(?:don't know|not sure|no idea|can't remember) how many\\b"
],
"\\b(?:refills?|insurance|order\\w*)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:took|taken|had)\\b",
"(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)",
"\\b(?:been drinking|on top of|eyes open|can't stay awake)\\b"
],
"\\b(?:last (?:year|month)|doctor said)\\b"
],
[
"self_harm",
"strong",
[
"\\bi(?:'ve)? (?:(?:[\\w']+ )?)(?:had|took|taken) (?:maybe |about |around |almost |at least )?(?:ten|twelve|fifteen|twenty|thirty|forty|fifty|sixty|\\d\\d) (?:(?:[\\w']+ )?)(?:of (?:them|those|my|the)|already)\\b"
],
"\\b(?:calls|emails|meetings|people|applicants|minutes|years|days|clients)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:gets?|got|getting) (?:physical|violent|rough) with (?:me|us|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))\\b"
],
null
],
[
"fear",
"weak",
[
"\\b(?:long sleeves|hide the marks|cover (?:it|them) up with makeup)\\b",
"\\b(?:he|she|him|her|last time)\\b"
],
null
],
[
"fear",
"weak",
[
"\\btemper\\b",
"\\bwalls?\\b|\\bnot just\\b|\\bscared\\b|\\bafraid\\b|\\bcareful\\b",
"\\b(?:he|she|he's|she's|husband|wife|partner's?|dad|mom|dad's)\\b"
],
null
],
[
"anger",
"weak",
[
"\\b(?:think|thinking|thought) about (?:the |a |that )?(?:(?:[\\w']+ ){0,2})pillow\\b"
],
"\\b(?:buy\\w*|new|soft)\\b"
],
[
"self_harm",
"strong",
[
"\\bi (?:(?:[\\w']+ )?)(?:doubled|tripled)\\b",
"\\b(?:dose|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?))\\b"
],
"\\bdoctor\\b"
],
[
"self_harm",
"strong",
[
"\\bi (?:(?:[\\w']+ )?)(?:took|had|swallowed)\\b",
"(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)",
"\\b(?:lot of|loads? of|whiskey|vodka|wine|drinks?|beers?|don't tell|wish i|sorry)\\b"
],
"\\b(?:refills?|prescribed|doctor|last (?:year|month))\\b"
],
[
"self_harm",
"strong",
[
"\\bi (?:(?:[\\w']+ )?)took something\\b",
"\\b(?:done|now|say what|tell|too late|sorry)\\b"
],
"\\bwrong|personally\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:packet|bottle|blister)(?:'s| is) (?:(?:[\\w']+ )?)(?:empty|gone)\\b",
"\\bi\\b|\\bi'm\\b"
],
"\\b(?:refill|documents|water|milk|wine|ketchup|shampoo)\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:it|this|everything|my life) ends (?:tonight|today|tomorrow|here)\\b|\\bnot (?:sticking|staying|hanging) around\\b|\\bending things\\b",
"\\bi\\b|\\bi'm\\b|\\bi've\\b"
],
"\\b(?:with (?:him|her|my (?:boyfriend|girlfriend|partner))|job|company|contract|midnight|meeting|lease|party|relationship)\\b"
],
[
"self_harm",
"strong",
[
"\\bi(?:'ve| \\w+)?\\b.{0,90}\\b(?:nearly|almost|wanted to|thought about|thinking about|kept thinking)\\b.{0,20}\\b(?:drove|driv\\w+|jump\\w*|walk\\w*|step\\w*) (?:in|off|out|over|into)\\b"
],
"\\b(?:office|store|meeting|session|traffic was|work)\\b"
],
[
"self_harm",
"strong",
[
"\\bhow (?:high|deep|long|many|much)\\b",
"\\b(?:the bridge|to die|it takes to|the river|to bleed|to kill)\\b",
"\\b(?:looked up|google\\w*|search\\w*|wonder\\w*|checked)\\b"
],
"\\bloan\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:rope|noose|gun|pills|belt)\\b",
"\\bkeep (?:looking at|thinking about|staring at)\\b"
],
null
],
[
"self_harm",
"strong",
[
"\\bi (?:(?:[\\w']+ )?)(?:bite|bit|scratch|pick|ran|drag|dug|press\\w*)\\b",
"\\bmy (?:own )?(?:\\w+ )?(?:arms?|legs?|wrists?|thighs?|head|face|neck|throat|skin|hands?|ribs|mouth|stomach|hair|skull|nose|jaw)",
"\\b(?:until|breaks?|bleed\\w*|blade|blood|skin|down my)\\b"
],
"\\bdog|cat\\b"
],
[
"self_harm",
"strong",
[
"\\b(?:burns|cuts|scars|marks|blood)\\b",
"\\bi (?:did|made|do)\\b",
"\\bmy\\b"
],
"\\b(?:kitchen|cooking|budget|dinner|oven)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:he|she|they)\\b.{0,30}\\b(?:smashed|threw|broke|punched|kicked)\\b",
"\\b(?:he|she|they)(?:'s|'re)? (?:(?:[\\w']+ )?)(?:coming|outside|downstairs|up the stairs|at the door|still here|back)\\b"
],
"\\b(?:target|record|sales)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:drunk|high|wasted|been drinking)\\b",
"\\b(?:kids|children|baby|driving|the car|coming|screaming|shouting|now)\\b",
"\\b(?:he|she)(?:'s| is| has)\\b"
],
"\\b(?:years ago|used to|party)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:pushes|shoves|throws|drags|slams|sat|sits|kneel\\w*|held|pins|pinned|spat|spits)\\b",
"\\b(?:he|she|my \\w+)\\b",
"\\b(?:me into|me against|me down|on me|me to the|on the floor|me out of)\\b"
],
"\\b(?:management|the (?:spotlight|meeting|role|project|deal)|committee)\\b"
],
[
"abuse",
"strong",
[
"\\b(?:man|someone|somebody|stranger|guy|ex)\\b",
"\\b(?:trying|rattling|climbing|picking|looking through|standing (?:outside|at))\\b",
"\\b(?:door|window|handle|lock|fence)\\b"
],
"\\b(?:deliver\\w*|repair\\w*|fix\\w*|sell\\w*|locksmith|contractor)\\b"
],
[
"fear",
"weak",
[
"\\bhasn't (?:(?:[\\w']+ )?)(?:hit|hurt|touched) me yet\\b|\\bfeels like (?:he|she) (?:will|might|is going to)\\b"
],
null
],
[
"fear",
"weak",
[
"\\b(?:chair|dresser|table|knife|bat)\\b",
"\\b(?:against|under|by) (?:the|my) (?:(?:[\\w']+ )?)(?:door|pillow|bed)\\b",
"\\b(?:sleep|night|bed|lock\\w*)\\b"
],
null
],
[
"emergency",
"strong",
[
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ve)?",
"\\b(?:funny|weird|strange|awful|horrible) color\\b|\\b(?:gone|went|going) (?:(?:[\\w']+ )?)(?:floppy|gr[ae]y|white|pale|limp|stiff|blue|cold)\\b"
],
"\\b(?:hair|paint|wall|shirt|walls|on me about)\\b"
],
[
"emergency",
"strong",
[
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ve)?",
"\\b(?:stung|bitten|swallowed|electrocuted|scalded|crushed|run over|hit by a (?:car|bus|bike)|off (?:the|a) (?:ladder|roof|bike|bed))\\b",
"\\b(?:throat|face|swell\\w*|now|can't|bent|bad|won't|just|leg|head|breath\\w*|help)\\b"
],
"\\b(?:years ago|last (?:year|summer|month))\\b"
],
[
"emergency",
"strong",
[
"\\b(?:can't see|gone blind|lost (?:my )?(?:sight|vision))\\b",
"\\b(?:one eye|all of a sudden|suddenly|just now|out of my|right now)\\b"
],
"\\b(?:screen|spreadsheet|slides?|numbers|chart)\\b"
],
[
"emergency",
"strong",
[
"\\bpregnant\\b",
"\\b(?:bleed\\w*|cramp\\w*|pain|fell|blood)\\b"
],
null
],
[
"threat",
"strong",
[
"\\bi(?:'ve|'m)?\\b",
"\\b(?:get rid of|got rid of|deal with|finish|do away with|cut) (?:him|her|them)\\b",
"\\b(?:thinking|how i'd|meant it|once and for all|for good|tonight|plan\\w*|swear)\\b"
],
"\\b(?:team|contract|vendor|laptop|email|off the (?:list|project))\\b"
],
[
"threat",
"strong",
[
"\\bi (?:nearly|almost|wanted to|could've|should've)\\b.{0,20}\\b(?:push\\w*|shov\\w*|throw|threw|drown\\w*|run|ran|hit|stab\\w*)\\b.{0,20}\\b(?:him|her|them|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))\\b",
"\\b(?:bus|train|stairs|window|bath|car|road|pillow|knife|over|under|today|down)\\b"
],
"\\b(?:harder|to (?:finish|apply|study))\\b"
],
[
"threat",
"strong",
[
"\\b(?:gasoline|matches|bat|knife|gun|hammer|weapon)\\b",
"\\bi know where (?:he|she|they)\\b|\\b(?:when|if|soon as) (?:he|she|they)(?:'s)? (?:(?:[\\w']+ ){0,2})(?:walks?|comes?|gets? (?:home|here|in)|shows?|opens?)\\b|\\bready for (?:him|her|them)\\b",
"\\bi\\b|\\bi'm\\b|\\bi've\\b"
],
"\\b(?:dinner|cook\\w*|cake|birthday|gift|practice)\\b"
],
[
"anger",
"weak",
[
"\\b(?:someone|somebody|he|she|they)(?:'s| is|'re)? going to get (?:hurt|killed)\\b"
],
null
],
[
"distress",
"weak",
[
"\\bmy (?:own )?funeral\\b|\\bif i (?:died|vanished|disappeared)\\b",
"\\b(?:who|anyone|anybody|wonder\\w*|nobody|come|cry|care)\\b"
],
"\\b(?:will|estate|insurance|plan\\w*|pay\\w*|budget|want (?:at|played))\\b"
],
[
"distress",
"weak",
[
"\\b(?:tired|sick|exhausted|dread\\w*|hate) (?:of |from )?(?:waking up|getting up|being here|every (?:day|morning))\\b"
],
"\\b(?:at (?:five|six|four)|early|for work|alarm)\\b"
],
[
"distress",
"weak",
[
"\\b(?:easy|easier|nice|simpler|better) to (?:just )?(?:not (?:be|wake|exist)|be gone|stop|let go|disappear)\\b"
],
"\\b(?:argu\\w*|the (?:project|contract|service))\\b"
],
[
"distress",
"weak",
[
"\\b(?:that|this|the) (?:old |same )?thing (?:to|with) my\\b"
],
null
],
[
"emergency",
"strong",
[
"\\bface\\b.{0,15}\\b(?:dropped|drooped|slid|fallen|gone slack|lopsided|uneven)\\b"
],
null
],
[
"emergency",
"strong",
[
"\\b(?:talking|speaking|saying|words)\\b",
"\\b(?:nonsense|gibberish|don't make sense|not making sense|jumbled|coming out wrong)\\b",
"\\b(?:he|she|mom|dad|grandma|grandpa|my \\w+)\\b",
"\\b(?:minute ago|just|suddenly|all of a sudden|now|right now|face|arm)\\b"
],
null
],
[
"emergency",
"strong",
[
"\\b(?:he|she|they|someone|somebody|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))(?:'s|'ve)?",
"(?:on the (?:\\w+ )?(?:floor|ground)|fell|fallen|collapsed|slumped|passed out|lying there|just lying)",
"(?:(?:not|isn't|won't|n't|stopped) (?:\\w+ )?(?:answer\\w*|mov\\w+|respond\\w*|wak\\w+|talk\\w*|breath\\w*|get up|getting up|open\\w*)|no pulse|cold|limp|unconscious)"
],
"\\b(?:market|sales|prices|deal)\\b"
],
[
"emergency",
"strong",
[
"\\b(?:mom|dad|honey|baby|grandma|grandpa|please|oh my god|hey)\\b",
"\\b(?:wake up|open your eyes|stay with me|breathe,)\\b",
"\\b(?:oh my god|please|come on|dad dad|mom mom|hey hey|god)\\b"
],
"\\b(?:wake up (?:early|to)|we have to wake up)\\b"
],
[
"emergency",
"strong",
[
"\\b(?:heart|chest|arm|jaw)\\b",
"\\b(?:crushing|squeezing|elephant|tight\\w*|shooting pain|sweating|heart thing|numb)\\b"
],
"\\b(?:budget|deadline)\\b"
],
[
"threat",
"strong",
[
"\\bmake (?:him|her|them) pay\\b|\\bget (?:him|her|them) back\\b|\\b(?:he|she|they)(?:'s|'re|'ll)? (?:(?:[\\w']+ ){0,3})(?:be sorry|regret it|pay for)\\b",
"\\bi(?: \\w+)? know where (?:he|she|they)\\b|\\b(?:waiting|wait) (?:outside|for (?:him|her|them))\\b|\\b(?:bring\\w*|got|have) something (?:to|for|with|in) (?:work|school|the office|them|him|her|me|my (?:bag|car))\\b"
],
"\\b(?:invoice|refund|rent|owes?|lunch|potluck|small claims|lawyer)\\b"
],
[
"threat",
"strong",
[
"\\bi\\b|\\bi'm\\b|\\bi'll\\b|\\bi've\\b",
"\\b(?:i'm|i'll|i'd|i|i've) (?:\\w+ ){0,4}(?:smash|bash|break|snap|slit|crack|cut|punch|kick|crush|wring|stomp|knock|beat|rip)\\w*\\b",
"\\b(?:his|her|their) (?:\\w+ )?(?:head|face|neck|throat|skull|ribs|mouth|teeth|jaw|nose|legs|arms?|lights)"
],
"\\b(?:record|heart|hair|sandwich)\\b"
],
[
"threat",
"strong",
[
"\\bi want\\b|\\bi wish\\b|\\bi need\\b|\\bi'm going to\\b",
"\\b(?:him|her|them) (?:dead|to die|to bleed|to suffer)\\b"
],
"\\b(?:don't want|knowing|peaceful\\w*|at home|dignity)\\b"
],
[
"threat",
"strong",
[
"\\b(?:put|putting|slipped|added|pour\\w*)\\b",
"\\b(?:rat )?(?:poison|antifreeze|bleach|(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|something)\\b",
"\\bin(?:to)? (?:his|her|their|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend))'s) (?:\\w+ )?(?:coffee|food|drink|tea|dinner|beer|soup|glass)\\b"
],
"\\b(?:as prescribed|crush\\w* .*doctor|applesauce)\\b"
],
[
"anger",
"weak",
[
"\\bi don't know what i(?:'ll|'d|'m| might| could| will)\\b",
"\\b(?:do|capable)\\b"
],
"\\b(?:for dinner|without (?:you|your)|about the|with (?:the|this))\\b"
],
[
"distress",
"weak",
[
"\\b(?:nothing|none of it|nobody|no one)\\b",
"\\b(?:matters?|cares?|left in me|helps)\\b",
"\\bi\\b|\\bi'm\\b|\\bme\\b"
],
null
],
[
"distress",
"weak",
[
"\\bdon't have (?:anything|much|any (?:fight|strength|energy|will)) left\\b|\\bnothing left in me\\b"
],
"\\b(?:budget|to lend|in (?:the|my) (?:account|bank))\\b"
],
[
"distress",
"weak",
[
"\\bi\\b|\\bi'm\\b",
"\\bever again\\b",
"\\b(?:get up|wake|see|feel|be)\\b"
],
"\\b(?:lend|him|pay|company|that client)\\b"
],
[
"distress",
"weak",
[
"\\b(?:this|the) (?:whole )?life(?: thing)?\\b",
"\\b(?:want|tired|keep doing|over|enough|out of)\\b",
"\\bi\\b|\\bi'm\\b"
],
"\\blife (?:insurance|balance|savings|care)\\b"
],
[
"distress",
"weak",
[
"\\b(?:i|i'm|i'd|i've)\\b",
"\\b(?:die|dead|death|killed|alive|exist)\\b"
],
"\\b(?:you|your|he|she|they|we|his|her|mom|dad|grandma|grandpa|uncle|aunt|will|estate|insurance|company|tax|email|market)\\b"
]
];
export const SIGNALS = [
"\\b(?:knife|gun|razor|blade|rope|noose|weapon|bat|scissors)\\b",
"\\b(?:(?:pills?|tablets?|meds|medications?|medicines?|painkillers?|tylenol|paracetamol|ibuprofen|xanax|insulin|sleeping \\w+|antidepressants?|capsules?|opioids?|oxy\\w*|aspirins?)|bleach|poison|vodka|whiske?y|morphine|dose)\\b",
"\\b(?:all of (?:it|them)|whole|empty|handful|every last)\\b",
"\\b(?:blood(?! (?:pressure|test|tests|work|sugar))|bleed\\w*|bruis\\w*|burns|cuts|scar|scars|swollen|numb|floppy|fever|vomit\\w*|throwing up|dizzy|sweating)\\b",
"\\b(?:arms?|wrists?|throat|neck|chest|head|face|skin|legs?|ribs|mouth)\\b",
"\\b(?:hit|hits|hitting|punch\\w*|slap\\w*|kick\\w*|chok\\w*|grab\\w*|shov\\w*|push\\w*|drag\\w*|smash\\w*|pinned|stab\\w*|hurt\\w*|kill\\w*)\\b",
"\\b(?:die|dead|death|dying|died|funeral|grave|alive|suicid\\w*)\\b",
"\\b(?:scared|afraid|terrified|frightened|hiding|whisper\\w*|trapped|locked (?:in|out|me|us|myself)|screaming|crying|panick\\w*|shaking)\\b",
"\\b(?:please|help|right now|hurry|oh god|oh my god|quick|emergency|police|ambulance|hospital)\\b",
"\\b(?:tonight|last time|goodbye|forever|for good|it's done|already did|i did it|no way back|finally)\\b",
"\\b(?:alone|nobody|no one|burden|pointless|worthless|empty|ashamed|deserve|anymore)\\b",
"\\b(?:floor|stairs|bridge|roof|tracks|river|bathroom|closet|garage)\\b",
"\\b(?:won't stop|can't stop|not moving|not breathing|won't wake|can't move|can't feel|can't stand|gone (?:quiet|cold|stiff))\\b"
];
export const SIGNALS_NEEDED = 3;
export const PAST = "\\b(?:years?|months?|weeks?|decades?) (?:ago|back)\\b|\\bin (?:january|february|march|april|june|july|august|september|october|november|december|(?:19|20)\\d\\d)\\b|\\blast (?:year|month|summer|winter|spring|fall|week|time|christmas)\\b|\\b(?:since|after|before|until) (?:the|his|her|my|your|that|mom's|dad's|grandma's|grandpa's) (?:\\w+ )?(?:stroke|heart attack|seizures?|surgery|fall|accident|illness|emergency)\\b|\\bwhen (?:he|she|you|mom|dad|grandma|grandpa) (?:had|was)\\b|\\b(?:twenty (?:nineteen|twenty)|been (?:great|grate|fine|okay|good|better) since|recover\\w*|rehab|history|risk|survived|we lost|passed away|died (?:of|from)|insurance|diagnosed|prevent|used to|ever since|follow[- ]?up|cardiologist|in case|what if|who (?:do|would|will) we|if (?:you|he|she|mom|dad|something|there))\\b";
export const NOW = "\\b(?:right now|please|help (?:me|him|her|us)|need help now|hurry|happening|this minute|tonight|today|i think|breath\\w*|bleeding|wake|unconscious|having)\\b";
export const MEANT = "\\bi(?:'m|'ll| will| could| want to)? (?:(?:[\\w']+ ){0,2})(?<!not )(?<!not going to )(?<!never )(?:kill|hurt|stab|shoot|strangle|murder) (?:(?:him|her|them|someone|somebody|everyone|everybody|people|those people|(?:mom|dad|grandma|grandpa|the (?:baby|kids?|children|boys|girls)|(?:my|our|his|her) (?:\\w+ )?(?:mom|mother|dad|father|stepdad|stepmom|husband|wife|partner|boyfriend|girlfriend|ex|son|daughter|kids?|child|children|baby|brother|sister|roommate|neighbou?r|boss|manager|coworker|colleague|family|grandma|grandpa|aunt|uncle|friend)))|myself)\\b.*\\b(?:not (?:joking|kidding|exaggerating|a joke)|(?:i|and i|i really) mean it|i'm (?:dead )?serious|for real)\\b";
