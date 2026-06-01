import { useState, useRef, useEffect, useCallback } from "react";

const BOOKS = [
  {
    id: 1, emoji: "📓", title: "The Giggle Diary", tag: "funny",
    chapters: [
      { title: "The Banana Peel", emoji: "🍌", pages: [
        { emoji: "📓", text: "My name is Emma Clarke and I have the most important job in the whole school.\n\nI am the official Keeper of Funny Things at Maplewood Primary.\n\nThis basically means: if something hilarious happens, I write it down. Every. Single. Detail.\n\nMy mum says I should be a journalist. My dad says I should be a comedian. My little brother says I should be quiet.\n\nHe is not funny enough to be in this diary." },
        { emoji: "✨", text: "My diary has a sparkly purple cover with a little lock on it.\n\nThe lock doesn't actually work. My brother figured that out in approximately four seconds.\n\nI have now hidden the diary inside my pillowcase, inside a shoebox, under my bed, behind a pile of old magazines.\n\nHe found it in three seconds.\n\nI don't know how he does it. He is seven and mostly interested in eating cereal straight from the box." },
        { emoji: "😐", text: "On Monday morning, Mr. Watson walked into class holding a MASSIVE stack of spelling tests.\n\nMr. Watson is our teacher. He has never, in recorded history, smiled.\n\nOnce, in Year 3, someone told him a joke. He looked at them for a very long time and then said: 'Please open your maths book.'\n\nThe joke was about a chicken crossing a road. It was not even a bad joke.\n\nAnyway. He was walking in very importantly, like he always does. Chin up. Shoulders back. Spelling tests held dramatically in the air." },
        { emoji: "🍌", text: "Nobody knows where the banana peel came from.\n\nThe leading theories are:\n1. Tyler dropped it (Tyler is always eating something)\n2. It fell out of someone's bag\n3. It appeared by magic specifically to ruin Mr. Watson's Monday\n\nWhatever the reason — it was there. Right by the door. Yellow and curled and absolutely ready to cause chaos.\n\nMr. Watson's left foot hit it at full walking speed." },
        { emoji: "🌀", text: "What happened next was the most spectacular thing I have ever seen with my own two eyes.\n\nHis arms shot straight up like he was celebrating a goal.\n\nThe spelling tests exploded into the air like confetti.\n\nHe spun 180 degrees to the left.\n\nThen 180 degrees to the right.\n\nThen he sat down on the floor very suddenly and very completely.\n\nFor one whole second, nobody breathed.\n\nThen Jamie made a noise like a deflating balloon trying not to laugh, and that was it. We were all done." },
        { emoji: "🤫", text: "Mr. Watson sat on the floor surrounded by spelling tests.\n\nHe looked up at the ceiling for a very long time.\n\nThe ceiling did not help him.\n\nThen he looked at the banana peel, which was sitting next to his shoe looking extremely pleased with itself.\n\nThen he said, very quietly, in his most serious teacher voice:\n\n'...Bananas.'\n\nI nearly fell off my chair.\n\nPriya did actually fall off her chair. We don't talk about that." },
        { emoji: "✏️", text: "My hand was already moving across the page before Mr. Watson had even stood up.\n\nI wrote everything. The arms. The spinning. The sound the spelling tests made when they hit the floor (a sort of WHOOMPH). The face. The ceiling stare. The banana speech.\n\nI drew a little diagram with arrows showing the exact spin direction.\n\nThis was going in the records.\n\nThis was possibly the greatest entry in the history of the Giggle Diary.\n\nI gave it five stars and underlined it twice." },
      ]},
      { title: "The Drawing", emoji: "✏️", pages: [
        { emoji: "🎨", text: "At lunch I did the drawing.\n\nI am not, technically, a brilliant artist. My people look a bit like potatoes with arms.\n\nBut for this drawing I really tried.\n\nI drew Mr. Watson with his arms straight up and his face doing the exact expression — which was somewhere between surprised and deeply offended.\n\nI drew the spelling tests flying around his head like a very academic snowstorm.\n\nI drew the banana peel in the corner, looking smug.\n\nIt was, honestly, my greatest work." },
        { emoji: "😂", text: "I showed Priya at lunch.\n\nShe looked at it for about two seconds.\n\nThen she snorted milk out of her nose.\n\nNot a little bit of milk. A proper, full, impressive amount of milk.\n\nIt went on the table and slightly on my sandwich, which I was not thrilled about, but I understood. Some things are more important than sandwiches.\n\n'This is the best thing I have ever seen,' she said, wiping her face with a piece of kitchen roll.\n\n'I know,' I said." },
        { emoji: "📰", text: "'You have to show everyone,' said Priya.\n\n'I can't,' I said. 'What if Mr. Watson sees it?'\n\n'You could put it in the school newsletter,' said Priya. 'Anonymously. No name.'\n\nI thought about this.\n\nThe school newsletter goes to every single family in the school. That's like 400 people.\n\n400 people seeing the drawing.\n\n400 people laughing at the banana peel incident.\n\nI looked at the drawing again. The smug banana peel really was very good.\n\n'I'll think about it,' I said." },
        { emoji: "🤔", text: "I thought about it for the rest of lunch.\n\nI thought about it during maths.\n\nI thought about it during the fire drill, which took twenty-five minutes because someone had left a jacket over the alarm sensor and nobody could find whose jacket it was.\n\n(It was Tyler's. It is always Tyler's.)\n\nBy the time I got home, I had made a decision.\n\nI was going to put it in the newsletter.\n\nAnonymously.\n\nWith a very small note at the bottom saying 'submitted by a concerned student who witnessed the whole thing.'" },
      ]},
      { title: "The Big Mistake", emoji: "😬", pages: [
        { emoji: "😬", text: "The next day I brought the diary to school to show Priya the new entry I'd written about the fire drill jacket situation.\n\nI put it on my desk while I got my pencil case out of my bag.\n\nThis was my mistake.\n\nI should have kept it in my bag.\n\nI should have kept it at home.\n\nI should have kept it on the moon.\n\nBecause when I looked up, Mr. Watson was standing right next to my desk, and he was holding my diary." },
        { emoji: "😱", text: "'Is this yours, Emma?' he asked.\n\nHis voice was very calm. This was actually more frightening than if he'd been cross.\n\n'Yes,' I said. My voice came out as a small squeak, like a mouse who has just seen something upsetting.\n\n'Hmm,' said Mr. Watson.\n\nHe looked at the sparkly purple cover.\n\nHe looked at me.\n\nHe looked at the cover again.\n\nThen he opened it to the first page.\n\nI closed my eyes and tried to remember if there was anything embarrassing in there besides the banana peel drawing.\n\nThere was quite a lot, actually." },
        { emoji: "🤣", text: "There was a very, very long silence.\n\nI kept my eyes closed.\n\nPriya, who sits next to me, later told me her exact thoughts during the silence were: 'We are both going to detention forever.'\n\nAnd then something happened that had never happened before in the entire history of Maplewood Primary School.\n\nMr. Watson laughed.\n\nNot a polite little chuckle. A proper, loud, surprised laugh that seemed to shock even him. He actually had to take his glasses off and wipe his eyes.\n\nI opened one eye cautiously." },
        { emoji: "⭐", text: "'This,' said Mr. Watson, holding up the diary, 'is genuinely the funniest thing I have read in twenty-three years of teaching.'\n\nI opened the other eye.\n\n'The diagram with the arrows,' he said, 'is a particular highlight.'\n\n'Thank you,' I whispered.\n\n'You should be a writer, Emma,' he said. 'A proper one. You notice things. You describe them well. And your banana peel rendering is extremely accurate.'\n\nI started grinning so hard my face nearly fell off.\n\nPriya looked like she might cry with relief." },
      ]},
      { title: "Famous!", emoji: "🌟", pages: [
        { emoji: "📚", text: "Mr. Watson asked if he could put the diary on the class bookshelf.\n\nI said yes, obviously, because you don't say no to Mr. Watson.\n\nBut also because I kind of wanted to say yes anyway.\n\nHe made a little label on the computer and printed it out and laminated it.\n\nIt said: EMMA'S GIGGLE DIARY — PLEASE READ AND LAUGH. TISSUES PROVIDED IF NEEDED.\n\nThere were not actually any tissues. But it was a nice touch." },
        { emoji: "😄", text: "By Tuesday, children from Year 3 were coming in at break time to read it.\n\nBy Wednesday, Year 4 had heard about the banana peel drawing and were queuing up.\n\nOn Thursday, Mrs. Patel the headteacher came in personally.\n\nShe read the banana peel entry.\n\nShe read the diagram.\n\nShe laughed so hard she had to sit down in Mr. Watson's chair.\n\nMr. Watson did not look completely happy about this, but he also didn't say anything, which I think counts as a compliment." },
        { emoji: "🎉", text: "I started Volume 2 that same Thursday evening.\n\nOn the first page I wrote:\n\nTHE GIGGLE DIARY: VOLUME 2\nBy Emma Clarke, Age 8\nFuture Famous Author and Diagram Artist\n\nBelow that I wrote the first entry:\n\n'Today Priya walked into the glass door outside the library. She left a perfect face print including one nostril and her chin. I have drawn it here for the record with precise measurements.'\n\nI drew it with precise measurements.\n\nThe Giggle Diary was going to be very, very, very long indeed. THE END! 📓✨" },
      ]},
    ]
  },
  {
    id: 2, emoji: "🐶", title: "My Silly Dog", tag: "funny",
    chapters: [
      { title: "Meet Biscuit", emoji: "🐶", pages: [
        { emoji: "🐶", text: "My dog is called Biscuit and if you met him on the street you would think: what a lovely, normal, golden fluffy dog.\n\nYou would be completely wrong.\n\nBiscuit looks normal. He smells normal (mostly). He does normal dog things like sleeping in sunbeams and getting very excited about the word 'walk.'\n\nBut if you live with him — if you REALLY live with him — you start to notice things.\n\nThings that cannot be explained.\n\nThings that, frankly, should not be possible." },
        { emoji: "🤔", text: "Biscuit has three hobbies.\n\nNot walks. Not fetch. Not normal dog hobbies.\n\nHobby One is stealing socks.\nHobby Two is barking at clouds.\nHobby Three is making food end up on the floor.\n\nNone of these hobbies have ever been properly explained.\n\nMy dad spent three weeks trying to figure out the food one. He set up a camera. He watched the footage four times. The food still ended up on the floor and the camera somehow captured nothing useful except forty minutes of Biscuit apparently sleeping." },
        { emoji: "🧦", text: "The sock situation is as follows.\n\nBiscuit steals exactly one sock from each pair. Never both. Always one.\n\nWe know this because we counted.\n\nCurrently under my bed there are: fourteen left socks. Zero right socks. One sock that might be a right sock but is so old we genuinely can't tell.\n\nWe have tried hiding socks. We have tried sock drawers with heavy things on top. We have tried keeping socks in a locked box.\n\nBiscuit got through the locked box.\n\nNobody knows how. The box was fine. The lock was fine. The sock was gone." },
        { emoji: "☁️", text: "The cloud barking is very specific.\n\nBiscuit does not bark at thunder. He does not bark at rain. He does not bark at aeroplanes, which fly directly overhead and are much louder than clouds.\n\nHe only barks at clouds.\n\nEspecially fluffy ones.\n\nEspecially if they look a bit like something — a sausage, a rabbit, what might possibly be a slightly threatening hat.\n\nLast Tuesday he stood in the garden for forty-five minutes barking at one specific cloud until it drifted behind a tree. Then he came inside, turned around three times, and went to sleep as if nothing had happened." },
        { emoji: "🍽️", text: "The food situation is harder to explain than the socks.\n\nWith the socks, at least, we know Biscuit takes them. We've seen him do it (once). We understand the mechanism even if we don't understand the motivation.\n\nWith the food, there is no mechanism.\n\nYou put food on the table. You sit down. You pick up your fork. You look away for one second — ONE second — and the food is on the floor.\n\nThe plate is still there. Right side up. Not moved. Like the food just... decided to leave." },
      ]},
      { title: "The Sock Investigation", emoji: "🧦", pages: [
        { emoji: "🔍", text: "I decided to investigate the sock situation properly and scientifically.\n\nI had a notebook. I had a pen. I had a plan.\n\nThe plan was called Operation: Get The Sock Back.\n\nStep 1: Place one clean sock (left, because that's what he takes) on the bedroom floor in plain sight.\nStep 2: Hide and observe.\nStep 3: When Biscuit arrives, follow him to the collection.\nStep 4: Retrieve all fourteen socks.\nStep 5: Understand how he does it.\n\nStep 5 was probably optimistic." },
        { emoji: "🙈", text: "I set up the sock trap at 4pm on a Saturday.\n\nI hid behind my wardrobe. This was not comfortable. My wardrobe is against the wall and there is a very small gap and I had to breathe quite carefully.\n\nBiscuit came in at 4:03.\n\nHe sniffed the sock.\n\nHe sniffed the air.\n\nHe looked around the room very slowly.\n\nAnd then — and I cannot stress how unsettling this was — he looked directly at the wardrobe. Right at the gap where I was hiding. For about five seconds.\n\nHe KNEW. He absolutely knew." },
        { emoji: "😮", text: "After staring at the wardrobe for what felt like an hour but was probably three minutes, Biscuit looked away.\n\nHe picked up the sock in his mouth.\n\nHe walked out of the room.\n\nI burst out from behind the wardrobe and ran after him.\n\nHe was not in the hall.\n\nHe was not in the kitchen.\n\nHe was not in the living room, the bathroom, the garden, or my parents' room.\n\nBiscuit had completely and entirely disappeared.\n\nI found him twenty minutes later in the garden, barking at a cloud shaped like a wellington boot." },
        { emoji: "📝", text: "I checked under my bed.\n\nFifteen left socks.\n\nThe new one was already there. It was on top of the pile, slightly damp, looking very settled.\n\nI sat on my bedroom floor for a while thinking about what I had just witnessed.\n\nIn my notebook I wrote:\n\nOBSERVATIONS: Subject is aware of surveillance. Subject has transportation method unknown to science. Subject shows no guilt whatsoever.\n\nCONCLUSION: UNSOLVED.\n\nThen I underlined UNSOLVED three times and drew a question mark with a small crying face next to it." },
      ]},
      { title: "The Dinner Disaster", emoji: "🍝", pages: [
        { emoji: "🍝", text: "Thursday was spaghetti bolognese night.\n\nSpaghetti bolognese is my absolute favourite dinner in the world. I had been thinking about it since Wednesday. I had mentioned it to Mum four times. I had checked the fridge to make sure all the ingredients were there.\n\nBiscuit was lying in the corner of the kitchen when we sat down.\n\nHis eyes were closed. His breathing was slow and regular. He had been asleep for at least an hour.\n\nMum put the plates on the table.\n\nI picked up my fork.\n\nI looked at my spaghetti.\n\nTen seconds later the spaghetti was on the floor." },
        { emoji: "😶", text: "Here is what I know for certain:\n\nI did not drop my fork. My fork was still in my hand.\nI did not move my plate. My plate was still in front of me, right side up, completely undisturbed.\nI did not knock anything. Nothing else on the table moved.\n\nHere is what I also know for certain:\n\nBiscuit was eating my spaghetti off the floor.\n\nHe was not apologetic about this. He was not sneaky about this. He was just eating the spaghetti as if it was a perfectly normal thing that happened to be on the floor for a perfectly normal reason.\n\nDad watched this happen and said 'I don't understand.' That makes two of us, Dad." },
        { emoji: "🚪", text: "Mum made me a new plate of spaghetti.\n\nThis time I had a plan.\n\nI picked up the plate, walked to the downstairs bathroom, went inside, locked the door, and sat on the closed toilet lid to eat my dinner.\n\nIt was not elegant. It was not how spaghetti bolognese should be eaten. The lighting was bad and there was nowhere to put my glass.\n\nBut the spaghetti stayed on my plate for the entire meal.\n\nWhen I came out, Biscuit was sitting outside the bathroom door.\n\nHe looked at me.\n\nI looked at him.\n\n'No,' I said.\n\nHe went back to the kitchen and sat on his bed and looked offended for the rest of the evening." },
      ]},
      { title: "Biscuit's Big Day", emoji: "🏆", pages: [
        { emoji: "🏆", text: "Mum had this idea that taking Biscuit to a dog show would be 'a fun family day out' and also 'might help him socialise with normal dogs.'\n\nDad said he didn't think Biscuit had a socialising problem, he had an 'operating outside the known laws of physics' problem, and a dog show probably couldn't fix that.\n\nMum booked the dog show anyway.\n\nWe arrived at Greenfield Community Centre at 10am with Biscuit freshly brushed and looking extremely golden and fluffy and, for once, completely innocent.\n\nHe won three awards." },
        { emoji: "🎖️", text: "Award One: Best Tricks.\n\nBiscuit was supposed to sit, stay, and roll over. He had been trained to do all three of these things.\n\nInstead, he walked directly to the judges' table, sat on the head judge's clipboard, and refused to move.\n\nThe judge tried to retrieve the clipboard. Biscuit sat more firmly.\n\nAfter four minutes of this, the other judge said: 'I mean, technically that IS sitting on command, in a way.'\n\nThey gave him first place. I think they just wanted him to move.\n\nHe moved as soon as the rosette was in Mum's hand. Not one second before." },
        { emoji: "🐾", text: "Award Two was Most Friendly, which he won by stealing the judge's sock mid-competition and wagging his tail so enthusiastically that everyone laughed and nobody was even cross.\n\nAward Three was a Special Award for Most Unique Personality, which the head judge said they had 'never given before and may never give again.'\n\nOn the way home, Dad's ice cream ended up on the floor of the car. The windows were up. Nobody moved.\n\nBiscuit sat in the back seat with all three rosettes pinned to his collar, looking like a golden fluffy trophy.\n\nI don't know how he does any of it.\n\nBut honestly? I really, really wouldn't change him. THE END! 🐾❤️" },
      ]},
    ]
  },
  {
    id: 3, emoji: "🎂", title: "Oops! I Did It Again", tag: "funny",
    chapters: [
      { title: "The Plan", emoji: "📝", pages: [
        { emoji: "🎂", text: "It was Mum's birthday on Saturday and Lily had a plan.\n\nA brilliant plan. A foolproof plan. A plan that had taken her approximately four minutes to think of and approximately zero minutes to properly think through.\n\nShe was going to bake Mum a birthday cake.\n\nA beautiful, homemade, made-with-love birthday cake.\n\nLily had never baked a cake before. She had, technically, never baked anything before, if you didn't count the time she made toast and it came out surprisingly dark on both sides.\n\nShe did not count the toast." },
        { emoji: "🤷", text: "What could possibly go wrong?\n\nLily made this list:\n- Nothing\n- Literally nothing\n- It will be fine\n\nThis was not a very thorough list.\n\nFor reference, here is what actually went wrong, which she did not put on the list because she did not know yet:\n- The oven temperature\n- The mixing\n- The oven temperature again\n- The timer\n- The oven temperature a third time\n- The icing colour\n- The smoke alarm (three separate occasions)\n- The eggshells (don't ask)\n- The spelling on the cake\n\nBut she didn't know any of that yet. She was still in the hopeful phase." },
        { emoji: "📖", text: "Lily found a recipe in Mum's big cookery book. It was for a Victoria sponge, which sounded nice and also had a picture that looked fairly achievable.\n\nShe got out:\n- Butter (a lot)\n- Sugar (also a lot)\n- Eggs (four, which seemed like too many but the recipe said so)\n- Flour (she knocked this over once getting it down from the shelf, which she cleaned up mostly)\n- Vanilla essence (she couldn't find this so she used lemon juice instead, which seemed similar)\n\nIt was not similar.\n\nShe turned on the oven." },
        { emoji: "🤨", text: "'Cream together the butter and sugar until pale and fluffy,' the recipe said.\n\nLily stared at the butter.\n\nShe stared at the sugar.\n\nShe stared at the recipe.\n\n'What does cream together mean?' she asked the kitchen.\n\nThe kitchen did not answer. The kitchen never answers. Lily has asked it things before.\n\nShe decided 'cream together' probably meant rub them against each other, which she did for about a minute until the butter was sort of smeared into the sugar in a way that could generously be described as combined.\n\n'Pale and fluffy' was maybe a bit generous. It looked more like 'beige and suspicious.' But she pressed on." },
      ]},
      { title: "The Smoke Alarm", emoji: "🚨", pages: [
        { emoji: "🔥", text: "Lily put the cake tin in the oven and sat down to wait.\n\nThe recipe said 25-30 minutes at 180 degrees.\n\nLily had set the oven to 280 degrees because she thought it might cook faster that way.\n\nThis is not how ovens work.\n\nShe also did not set a timer because she figured she would just check it in a bit.\n\n'A bit' turned out to be 35 minutes, during which she watched television and forgot entirely about the cake.\n\nThe smoke alarm reminded her.\n\nIt was very loud.\n\nThe outside of the cake was the colour of a very dark tarmac road. The inside was raw batter." },
        { emoji: "😴", text: "Dad came downstairs in his dressing gown even though it was 2pm, because he works from home on Saturdays and sometimes forgets to get dressed.\n\n'Why is it on fire?' he asked, looking at the smoke.\n\n'It's NOT on fire,' said Lily. 'It's just... very done on the outside.'\n\n'That's smoke,' said Dad.\n\n'It's steam,' said Lily. 'From the, um. Moisture.'\n\nDad looked at the cake tin. Then at Lily. Then at the smoke alarm, which was still going. Then back at Lily.\n\n'I'll make some tea,' he said, and went back upstairs.\n\nLily threw away Cake Attempt One." },
        { emoji: "🚨", text: "Cake Attempt Two: Lily set the temperature to exactly 180 degrees and felt very professional about it.\n\nShe also set a timer.\n\nUnfortunately she set the timer on the microwave instead of the actual oven, and the microwave timer just... beeped and stopped and didn't do anything else.\n\nShe didn't realise this until 40 minutes later, when the smoke alarm went off again.\n\nDad came back downstairs. He was wearing one slipper.\n\n'Still steaming?' he said.\n\n'It's a different steam,' said Lily.\n\nCake Attempt Two joined Cake Attempt One in the bin, which was now extremely full." },
      ]},
      { title: "The Purple Problem", emoji: "💜", pages: [
        { emoji: "💜", text: "Cake Attempt Three went into the oven at exactly 180 degrees with a proper timer set on Lily's phone with three backup alarms.\n\nWhile it baked, smelling genuinely lovely this time, Lily prepared the icing.\n\nThe recipe said 'buttercream icing in any colour you like.'\n\nLily decided blue. Mum's favourite colour was blue.\n\nShe mixed white icing sugar with butter. She added blue food colouring.\n\nThe icing turned purple.\n\nNot a gentle, pretty purple. A very confident, extremely saturated purple. The purple of someone who has made a decision and is not backing down from it." },
        { emoji: "😦", text: "Lily stared at the purple icing.\n\nShe added more blue food colouring. This is the logical thing to do when something is too purple — add more blue.\n\nIt went darker purple.\n\nShe added yellow, because yellow and blue make green, and maybe green plus purple would make something better.\n\nIt went a sort of brownish-purple-grey that looked like what would happen if a swamp and a bruise had a baby.\n\nShe stared at this for a while.\n\nThen she added MORE blue.\n\nIt went back to being very purple.\n\nAt this point Lily decided that purple was fine, actually. Purple was great. Mum would love purple. Probably." },
        { emoji: "🎂", text: "The smoke alarm went off a third time while Lily was doing the icing.\n\nNot because of the cake — the cake was perfect, golden, beautifully baked, genuinely her greatest achievement.\n\nBecause Lily had left the empty eggshells on the hob and accidentally turned on the wrong ring.\n\n'THIS IS FINE!' Lily announced to the kitchen. 'EVERYTHING IS COMPLETELY FINE!'\n\nThe kitchen, as always, did not respond.\n\nShe iced the cake purple. It had slightly wonky sides. One layer was noticeably taller than the other. It said HAPPY BIRTHDAY M because she ran out of room, and then 'um' with an arrow at the bottom.\n\nIt was the most beautiful thing she had ever made." },
      ]},
      { title: "The Best Cake Ever", emoji: "🥰", pages: [
        { emoji: "🎁", text: "Lily carried the cake into the living room on Mum's nicest plate, walking very slowly and carefully like she was transporting something extremely precious.\n\nWhich she was.\n\nMum was sitting on the sofa reading. She looked up when Lily came in.\n\nLily said 'SURPRISE!' and held up the cake.\n\nMum looked at the cake for a long time.\n\nThe cake was purple. It said HAPPY BIRTHDAY M (um). It had five candles on it, two of which were slightly wonky. One of the layers was definitely bigger than the other.\n\nMum's eyes went very shiny." },
        { emoji: "😭", text: "'Are you okay?' said Lily. 'Is it the purple? I can make another one if it's the purple. The smoke alarm only went off three times and the second time wasn't even really my fault because—'\n\n'Lily,' said Mum.\n\n'—the eggshells were very close to the hob and I didn't realise which ring I'd turned on and also the icing was supposed to be blue but it kept going purple and I tried adding yellow but that made it worse so—'\n\n'Lily,' said Mum again.\n\n'—I think next time I would use less food colouring, and also a bigger tin so the layers are more—'\n\n'LILY,' said Mum. 'I love it.'" },
        { emoji: "🎉", text: "They lit the candles and sang Happy Birthday very loudly and slightly out of tune.\n\nMum cut the cake and gave Lily the first slice.\n\nIt tasted absolutely, completely, perfectly brilliant.\n\nMaybe the lemon juice helped. Maybe the purple icing added something. Maybe it was just that it was made with a lot of effort and one or two small disasters and a genuinely enormous amount of love.\n\nMum had two slices and said it was the best birthday cake she'd ever had and she meant it.\n\nDad had some too and said the colour was 'unusual' and Lily told him he could have plain biscuits from the tin next year.\n\nTHE END! 🎂💜" },
      ]},
    ]
  },
  {
    id: 4, emoji: "🚌", title: "Worst School Trip Ever", tag: "funny",
    chapters: [
      { title: "Before We Even Left", emoji: "😬", pages: [
        { emoji: "🚌", text: "The school trip to Greenfield Science Museum was supposed to be the highlight of the term.\n\nMr. Higgins had been talking about it for three weeks. He had made a laminated information sheet. He had done a PowerPoint presentation with photographs of the exhibits. He had, on one occasion, described the museum's interactive electricity display as 'genuinely thrilling.'\n\nWe were all quite excited.\n\nThis excitement lasted until approximately 8:47am, which is when everything started going wrong.\n\nThe coach was leaving at 9. We hadn't even got on it yet." },
        { emoji: "🤢", text: "The first thing that went wrong was Tyler.\n\nTyler had eaten an entire large bag of Wotsits for breakfast. Not with breakfast. FOR breakfast. Just Wotsits. Orange, cheesy, entirely unsuitable Wotsits.\n\nHe was sick on the coach at 8:49.\n\nThe coach was still parked in the school car park. The engine wasn't even on.\n\nThe driver had to get a mop from the caretaker's cupboard. The caretaker was not pleased. The mop took eleven minutes to locate.\n\n'I thought it would be fine,' said Tyler.\n\n'Wotsits,' said Mr. Higgins, in a voice that suggested he had many thoughts about Wotsits but was choosing not to share them." },
        { emoji: "🥪", text: "The second thing was Zoe's permission slip, which she had definitely had and definitely given to her mum to sign and definitely put in her bag.\n\nIt was not in her bag.\n\nIt was not in her other bag.\n\nIt was not in her coat pocket, her cardigan pocket, her PE bag, or the small zipped pocket inside her main bag that she sometimes forgets exists.\n\nShe had to go back inside for fifteen minutes while the school secretary found a spare form and printed it and Zoe's mum signed it over the phone somehow, which involved a lot of explaining.\n\nThe third thing was Mr. Higgins sitting on Jamie's lunch.\n\nIt made a sound. A flat, disappointed sound. Like a sandwich that had given up." },
      ]},
      { title: "The Giant Puddle", emoji: "💧", pages: [
        { emoji: "💧", text: "We set off forty minutes late.\n\nMr. Higgins said this was fine, we had built in extra time, everything was still on schedule.\n\nThis was before the puddle.\n\nThe puddle appeared about twenty minutes into the journey, in the middle of a country lane that the sat-nav had inexplicably chosen as the best route.\n\nIt was not a normal puddle. It was the size of a small car park. It stretched from one hedge to the other hedge with no visible way around it.\n\nThe driver looked at it for a moment.\n\n'I think we can get through,' he said.\n\nMr. Higgins looked at it.\n\n'Are you sure?' said Mr. Higgins.\n\n'Pretty sure,' said the driver." },
        { emoji: "😱", text: "The front of the coach went through fine.\n\nThe middle of the coach went through, slightly more slowly.\n\nThe back wheels of the coach went in and then stopped.\n\nThe engine made a sound like a very large, very tired animal that had been asked to do too much.\n\nWater came up to the hubcaps.\n\nThen over the hubcaps.\n\nThe driver tried reversing. The wheels spun. Nothing moved.\n\nWe were stuck in the middle of an enormous puddle in a country lane with a museum to get to and forty-three children pressing their faces against the windows.\n\n'Right,' said Mr. Higgins, in the voice of a man experiencing something he had not put on the risk assessment form." },
        { emoji: "🚜", text: "The coach company sent a tractor.\n\nThis took fifty-five minutes.\n\nDuring the fifty-five minutes, Tyler ate the rest of his Wotsits, which he had brought as a second bag 'just in case.'\n\nMr. Higgins asked him not to. Tyler said he was hungry.\n\nThe tractor driver arrived, looked at the puddle, looked at the coach, looked at the puddle again, and said 'Cor blimey,' which seemed accurate.\n\nHe attached a rope to the front of the coach.\n\nHe pulled.\n\nThe coach moved.\n\nEveryone cheered.\n\nTyler was sick again just outside the village of Little Mossford, which is apparently famous for its duck pond and not, until now, for this." },
      ]},
      { title: "The Closed Museum", emoji: "🏛️", pages: [
        { emoji: "🏛️", text: "We arrived at Greenfield Science Museum at 12:34pm.\n\nThe museum was supposed to open at 10am and close at 5pm.\n\nOn the door there was a sign.\n\nThe sign said: CLOSED FOR EMERGENCY ROOF REPAIRS. WE APOLOGISE FOR ANY INCONVENIENCE. NORMAL SERVICE RESUMES THURSDAY.\n\nToday was Tuesday.\n\nMr. Higgins stood in front of the sign for quite a long time.\n\nHe read it once.\n\nHe read it again.\n\nHe took his glasses off, cleaned them on his shirt, and put them back on.\n\nHe read it a third time.\n\nThe sign still said the museum was closed." },
        { emoji: "😐", text: "'Right,' said Mr. Higgins.\n\nWe all waited.\n\n'Right,' he said again.\n\nWe kept waiting.\n\n'Plan B,' he said.\n\n'What's Plan B?' asked Zoe.\n\n'I'm working on it,' said Mr. Higgins.\n\nHe worked on it for about four minutes, standing very still and staring at the car park.\n\nThen he clapped his hands together in the way teachers do when they have decided to be cheerful about something, and said: 'Right! Who wants to learn about cloud formation?'\n\nNobody answered.\n\n'Excellent,' said Mr. Higgins. 'Find a patch of grass and sit down.'" },
        { emoji: "🪨", text: "Plan B turned out to be:\n\n1. A picnic on the grass outside the museum (15 minutes)\n2. A nature walk around the museum car park, during which Mr. Higgins pointed out three types of weed and a very old crisp packet (20 minutes)\n3. An outdoor lesson on cloud formation using actual clouds (25 minutes, during which it started to drizzle slightly)\n4. A competition to find the most interesting pebble (indefinite, because Mr. Higgins ran out of other ideas)\n\nZoe found a pebble that looked exactly like a potato. She named it Gerald immediately and without hesitation and carried it for the rest of the day.\n\nTyler found a pebble that looked exactly like Tyler. We all agreed this was true and also deeply strange." },
      ]},
      { title: "The Best Trip Ever", emoji: "🌟", pages: [
        { emoji: "📝", text: "On the coach home, Mr. Higgins made us write a reflection on what we had learned.\n\nThis is what different people wrote:\n\nJamie: 'I learned about puddles and also tractor rope tensile strength.'\nZoe: 'I learned that Gerald is the best pebble in the world and I will love him forever.'\nTyler: 'I learned that Wotsits do not mix with coach journeys. I will be having toast tomorrow.'\n\nI wrote a full three-page account of every single thing that had gone wrong, in precise chronological order, with times, a hand-drawn map of the puddle location, and a small portrait of Gerald the pebble.\n\nAt the bottom I wrote: BEST TRIP EVER. WOULD RECOMMEND. 10/10 NO NOTES." },
        { emoji: "😇", text: "Mr. Higgins read my account.\n\nHe read it for quite a long time.\n\nThen he put his head down on the seat in front of him and his shoulders started shaking.\n\nHe was laughing. Properly, silently, helplessly laughing.\n\nWhen we got back to school, all the parents were waiting in the car park looking worried because we were two and a half hours late and someone's mum had apparently called the council.\n\nMr. Higgins got off the coach, straightened his jacket, and said in a perfectly calm voice:\n\n'Everything is absolutely fine. It was a completely normal, educational, and uneventful school trip.'\n\nNone of us said a single word.\n\nWe are very good at secrets when we need to be. THE END! 🚌⭐" },
      ]},
    ]
  },
  {
    id: 5, emoji: "🧙", title: "The Worst Witch in Class", tag: "magical",
    chapters: [
      { title: "The Letter", emoji: "✉️", pages: [
        { emoji: "🧙", text: "My name is Dot and I have just received a letter telling me I have been accepted into Grimwood Academy for Young Witches.\n\nThis should be exciting.\n\nIt would be exciting, except for one small problem.\n\nI cannot do magic.\n\nNot even a tiny bit.\n\nI once tried to levitate a biscuit and it just sat there on the plate looking unimpressed.\n\nI tried for twenty-five minutes. The biscuit did not move. I ate it in the end, which felt like admitting defeat." },
        { emoji: "📜", text: "The letter was very official. It had a wax seal with a tiny owl and it smelled of candles and old books.\n\nIt said:\n\nDear Miss Dorothy Higgins,\nWe are delighted to inform you that you have been selected to attend Grimwood Academy for Young Witches.\n\nPlease bring: three black robes, one pointed hat, one wand, and a willingness to learn.\n\nHeadmistress Mortlake\n\nI read it four times. I was still not sure it was meant for me." },
        { emoji: "🤔", text: "I showed the letter to my mum.\n\nMum read it once and said 'Oh, wonderful!' like this was completely normal.\n\n'Mum,' I said. 'It's a witches school.'\n\n'Yes,' said Mum.\n\n'I can't do magic,' I said.\n\n'You levitated the cat last Tuesday,' said Mum.\n\nI stared at her.\n\n'I thought that was just the cat jumping,' I said.\n\nMum smiled in a way that suggested there were quite a few things she had been meaning to tell me.\n\nShe put the kettle on." },
        { emoji: "🐱", text: "Apparently our cat, Mr. Pickles, has been levitating accidentally for about three years.\n\nI thought he was just very good at jumping.\n\nHe is not very good at jumping. He is actually quite a lazy cat who mostly sleeps on the radiator.\n\nApparently I do magic without realising it. Little things. The time all my books rearranged into alphabetical order overnight. The time my homework wrote itself (I got an A, which felt unfair). The time it rained in my bedroom for four minutes.\n\nMum had been keeping a list.\n\nThe list was quite long." },
      ]},
      { title: "First Day", emoji: "🏫", pages: [
        { emoji: "🚂", text: "Getting to Grimwood Academy involves a train to Little Mosswick station, and then finding a door in the wall that is only visible to witches.\n\nI was worried I wouldn't be able to see it.\n\nI saw it immediately. It was bright purple with a brass knocker shaped like a frog and it was slightly glowing.\n\n'That seems quite visible,' I said to Mum.\n\n'Only to the right people,' said Mum.\n\nA man walked straight through where the door was without noticing it at all.\n\n'Oh,' I said. 'Right.'" },
        { emoji: "👩‍🏫", text: "Headmistress Mortlake was exactly what you'd expect from someone called Headmistress Mortlake.\n\nVery tall. Very grey hair. A pointed hat so perfectly pointed it looked measured with a ruler.\n\nShe looked at me for a long time when I arrived.\n\n'Dot Higgins,' she said.\n\n'Yes,' I said.\n\n'Unusual magic,' she said.\n\n'Thank you,' I said, which was probably the wrong response.\n\nShe made a noise that might have been a laugh. With Mortlake it was hard to tell." },
        { emoji: "✨", text: "The first lesson was Basic Levitation.\n\nEveryone else levitated their feathers immediately.\n\nI pointed my wand at my feather.\n\nI concentrated very hard.\n\nThe feather did not move.\n\nThen ALL the feathers in the room levitated simultaneously, plus three chairs, a bookcase, and the teacher's hat.\n\nThe teacher — Professor Twig — slowly rose three feet off the ground, still sitting in his chair, still holding his mug of tea.\n\n'Well,' he said from near the ceiling. 'The tea didn't spill. That's actually quite impressive control.'" },
      ]},
      { title: "The Big Showcase", emoji: "🏆", pages: [
        { emoji: "🎪", text: "At the end of term, Grimwood held its Annual Young Witches Showcase.\n\nEvery student performed one spell in front of the whole school.\n\nI had practised my spell for three weeks. A simple light spell — just a small glowing orb.\n\nHeadmistress Mortlake had made me practise it 47 times.\n\n'Small,' she said every single time. 'Just a small light, Dot.'\n\n'Small,' I agreed.\n\nI walked onto the stage. I saw Mum in the audience. Mr. Pickles was on her lap, floating about two inches off her knees.\n\nI pointed my wand and thought: small." },
        { emoji: "💫", text: "What happened was: the entire ceiling filled with thousands of tiny glowing lights, like every star in the sky had come inside for a visit.\n\nThey moved slowly, turning and drifting, and the whole room went very quiet.\n\nThen all the lights arranged themselves into a picture of a cat.\n\nThe cat looked exactly like Mr. Pickles.\n\nI hadn't asked them to do that. They just did.\n\nThere was a very long silence.\n\nThen everyone started clapping. Proper, loud, surprised clapping.\n\nMr. Pickles fell off Mum's lap because he forgot to float." },
        { emoji: "🎉", text: "Headmistress Mortlake was standing at the side of the stage.\n\nShe looked at the ceiling full of stars shaped like a cat.\n\nShe looked at me.\n\nShe was smiling. A proper smile.\n\n'Well,' she said. 'Small is relative, I suppose.'\n\nI came second in the showcase. Agatha came first because she turned twelve frogs back into chairs in under a minute.\n\nBut the ceiling stayed lit up all evening, and Mr. Pickles sat under the cat-shaped stars looking extremely pleased with himself.\n\nTHE END! 🧙✨" },
      ]},
    ]
  },
  {
    id: 6, emoji: "🦄", title: "Unicorn Academy — First Day!", tag: "fantasy",
    chapters: [
      { title: "The Golden Gates", emoji: "🌸", pages: [
        { emoji: "🦄", text: "Mia had wanted a unicorn her whole entire life.\n\nShe had unicorn posters, unicorn pencil cases, unicorn socks, unicorn bedsheets, and a unicorn mug she drank her morning orange juice from every single day.\n\nHer dad said she was 'quite into unicorns.'\n\nThis was an understatement roughly the size of a mountain.\n\nSo when the golden envelope arrived on her tenth birthday saying UNICORN ACADEMY — YOUR PLACE AWAITS, Mia did not scream.\n\nShe was very proud of this.\n\nShe screamed thirty seconds later. But the first thirty seconds were very dignified." },
        { emoji: "🌈", text: "Unicorn Academy was at the end of a meadow path that appeared only on sunny mornings.\n\nThe gates were gold and shaped like two unicorns rearing up with their horns touching at the top.\n\nBeyond the gates was the most beautiful place Mia had ever seen.\n\nGreen rolling hills. A sparkling river. Stables that looked both grand and cosy.\n\nAnd everywhere — absolutely everywhere — there were unicorns.\n\nWhite ones and silver ones and one very small one that appeared to be faintly pink.\n\nMia forgot how to speak for thirty seconds." },
        { emoji: "🐴", text: "The matching ceremony was held in the main stable yard.\n\nAll twelve new students stood in a line and the unicorns walked along slowly, choosing.\n\nThe unicorn that stopped at Mia was not white or silver.\n\nShe was a deep, warm gold — like honey in sunlight — with a mane the colour of autumn leaves.\n\nShe was also significantly smaller than the other unicorns.\n\nShe looked at Mia with very large brown eyes as if Mia was the most interesting person she had ever seen.\n\n'Hello,' said Mia.\n\nThe golden unicorn pressed her nose against Mia's hand.\n\n'Her name,' said the teacher quietly, 'is Bramble.'" },
      ]},
      { title: "Learning to Fly", emoji: "☁️", pages: [
        { emoji: "💨", text: "Unicorns can fly.\n\nMia knew this technically but knowing it and actually sitting on a unicorn who was ABOUT to fly were very different things.\n\nMia sat in the saddle and tried to look calm.\n\n'You look like you might be sick,' said the girl next to her, whose name was Petra.\n\n'I'm fine,' said Mia.\n\n'You've gone a bit grey,' said Petra.\n\n'That's my normal colour,' said Mia, which was not true." },
        { emoji: "🌤️", text: "The first flying lesson was simple: go up, go forward, come down.\n\nBramble went up slowly and carefully, testing each wingbeat as if she was checking the air was safe.\n\nMia gripped the saddle and tried very hard not to look down.\n\nShe looked down.\n\nThe ground was very far away.\n\nThe other students looked like toys.\n\nThe teacher looked like a very small, very calm dot.\n\n'Oh,' said Mia.\n\nBramble made a soft sound, like a question.\n\n'I'm okay,' said Mia. 'I just need a second.'\n\nBramble waited patiently in the sky. She was good at waiting." },
        { emoji: "⭐", text: "By the third lesson, Mia could fly.\n\nNot brilliantly. Not like Petra, who could already do turns and speed bursts.\n\nBut she could go up, go where she wanted, and come down without falling off.\n\nThe best bit was the clouds.\n\nFlying through a cloud felt like flying through a cold, soft, slightly damp hug.\n\nBramble loved clouds. She would slow down inside each one and turn her face into the mist and close her eyes.\n\nMia started doing the same thing.\n\nHer dad said she came home smelling like rain.\n\nShe took this as a compliment. THE END! 🦄🌈" },
      ]},
    ]
  },
  {
    id: 7, emoji: "👻", title: "The House at the End of Scribbly Lane", tag: "spooky",
    chapters: [
      { title: "The New House", emoji: "🏚️", pages: [
        { emoji: "🏠", text: "The house at the end of Scribbly Lane had been empty for eleven years.\n\nEverybody in town knew it was best to walk past it quickly and not look at the upstairs windows.\n\nNobody had ever explained why.\n\nNobody needed to.\n\nSo when Rosie's family moved IN to the house at the end of Scribbly Lane, the neighbours watched from their doorways with the expression of people who have Opinions but have decided not to share them.\n\nRosie thought the house was brilliant." },
        { emoji: "🕯️", text: "It had seventeen rooms. Rosie counted.\n\nThen she counted again and got eighteen.\n\nThen sixteen.\n\nShe decided the house had approximately seventeen rooms and left it at that.\n\nIt had a cellar that smelled of something sweetish that nobody could identify.\n\nIt had an attic with a locked door.\n\nAnd it had — Rosie noticed this on the very first night — a light in the upstairs window that turned itself on at exactly midnight.\n\nEvery single night.\n\nShe wrote this in her notebook under the heading: INTERESTING THINGS." },
        { emoji: "👻", text: "There were three ghosts.\n\nGhost One was called Humphrey — a baker from 1887 who had invented a very good ginger biscuit recipe that he was still cross nobody had published.\n\nGhost Two was called Agnes — eight years old (permanently) — who had the habit of appearing directly behind you when you weren't expecting it. She thought this was funny. It was not.\n\nGhost Three would not give a name and communicated exclusively through the midnight light and occasional rearrangements of furniture.\n\n'Is it dangerous?' Rosie asked.\n\n'Completely harmless,' said Humphrey. 'Just shy.'\n\nAgnes appeared directly behind Rosie.\n\n'HELLO,' said Agnes.\n\nRosie knocked over a lamp." },
      ]},
      { title: "The Sweet Shop Secret", emoji: "🍬", pages: [
        { emoji: "🗝️", text: "The sweetish smell from the cellar got stronger on rainy days.\n\nRosie had been trying to identify it for two weeks.\n\nOn a rainy Thursday she took a torch, a notebook, and her courage, and went down into the cellar.\n\nThe smell was coming from behind a wooden panel on the far wall.\n\nThe panel had a small brass handle.\n\nRosie pulled it." },
        { emoji: "🍬", text: "Behind the panel was a room the size of a large cupboard.\n\nOn the shelves were hundreds and hundreds of glass jars, all sealed with wax.\n\nThe labels said things like: Lemon drops, 1923. Pear humbug, 1931. Rose Turkish delight, 1944.\n\nThe entire secret room smelled of sweets.\n\nAgnes appeared next to Rosie's elbow.\n\n'Those are Humphrey's,' she said. 'He was going to open a sweet shop. He never got around to it.'" },
        { emoji: "🌟", text: "Rosie found Humphrey in the kitchen, doing what he always did — standing near the oven looking wistful.\n\n'Did you know your sweet shop is still down there?' she said.\n\n'The jars are still there,' said Rosie. 'All of them. Hundreds.'\n\nHumphrey made a sound that was something between surprise and a very old sadness and something lighter.\n\n'I thought they'd be gone,' he said.\n\n'Nope,' said Rosie. 'They smell amazing, by the way.'\n\nHumphrey smiled for the first time she'd seen.\n\nRosie decided that when she was older, she was going to open Humphrey's sweet shop for him.\n\nIt seemed only fair. THE END! 👻🍬" },
      ]},
    ]
  },
  {
    id: 8, emoji: "🚀", title: "Stella and the Stardust Express", tag: "space",
    chapters: [
      { title: "The Launch", emoji: "🌍", pages: [
        { emoji: "🚀", text: "The thing about being the first twelve-year-old on a space station is that nobody really prepared for it.\n\nThe crew had very thorough training. None of it included 'what to do when a child asks why the station smells like old socks.'\n\n'Recycled air,' said Engineer Priya, without looking up.\n\n'Oh,' said Stella. She wrote this in her mission journal.\n\nObservation 1: Space smells like old socks.\n\nThis was not in any of the brochures." },
        { emoji: "🌌", text: "Stella was on the Stardust Express because of the Young Space Pioneer Programme — one child per year, spending a month doing science experiments and sending reports back to schools on Earth.\n\nShe had beaten four thousand applicants.\n\nHer application essay said she mainly wanted to know what the stars looked like from the other side.\n\nApparently this was a good answer.\n\nNothing had prepared her for looking out of the window and seeing the Earth — whole and blue and completely silent — just hanging there in the dark." },
        { emoji: "🌏", text: "Looking at Earth from space was the strangest thing Stella had ever experienced.\n\nShe could see continents. She could see clouds moving slowly across oceans.\n\nSomewhere down there was her house. Her bedroom. Her mum, who had cried at the launch and then immediately said sorry for crying and then cried a bit more.\n\nSomewhere her cat was probably sitting on the kitchen table even though she wasn't supposed to.\n\nAll of it was in that small blue circle.\n\nShe pressed her hand against the cold glass.\n\n'Hello,' she said quietly.\n\nCaptain Obi appeared behind her. 'Gets everyone the first time,' he said kindly." },
        { emoji: "🔭", text: "On day three, one of her microbe experiments did something unexpected.\n\nIt glowed.\n\nNot brightly. Just a faint blue-green shimmer, barely visible in the dark.\n\nStella photographed it seventeen times and wrote three pages of notes.\n\nThen she went to find Dr. Chen, the chief scientist, who looked at the photograph and said 'That's... hm.' for about four minutes.\n\n'Is that good hm or bad hm?' Stella asked.\n\n'Unprecedented hm,' said Dr. Chen." },
      ]},
      { title: "Life in Zero Gravity", emoji: "🌀", pages: [
        { emoji: "🌀", text: "Nobody tells you how strange zero gravity is for everyday things.\n\nEating: everything floats. You eat from sealed packets. Stella dropped a biscuit on the first day and spent twenty minutes catching all the pieces before they got into the equipment.\n\nSleeping: you zip yourself into a sleeping bag attached to the wall. Strange for three nights. On night four Stella slept better than she ever had at home.\n\nHair: Stella's curly hair went in approximately fourteen directions at once. Engineer Priya said it looked like a very enthusiastic sea anemone.\n\nStella took this as a compliment." },
        { emoji: "💫", text: "On day eighteen, there was a meteor shower.\n\nCaptain Obi woke everyone up at 2am.\n\nThey all gathered at the main observation window.\n\nThe meteors came in streaks of white and gold, dozens of them, burning up as they hit the atmosphere far below. From up here you could see the whole arc of the shower spreading across the dark like someone scattering handfuls of light.\n\nNobody said anything for a long time.\n\nStella wrote in her journal the next morning:\n\n'I think I understand now why people spend their whole lives trying to get up here. It is not about leaving Earth. It is about seeing how beautiful it is from far away.'\n\nTHE END! 🚀⭐" },
      ]},
    ]
  },
];

const BADGES = [
  { emoji:"🐘", label:"PagePal",     desc:"You joined the PagePals book club. Welcome to the family!" },
  { emoji:"⭐", label:"First Read",  desc:"You read your very first book on PagePals. Every big reader starts somewhere!" },
  { emoji:"📚", label:"Bookworm",    desc:"You finished 3 whole books. You are a proper bookworm now!" },
  { emoji:"😂", label:"LOL",         desc:"You read a funny book and had a good giggle. Laughter is the best!" },
  { emoji:"🎀", label:"Top Pal",     desc:"You chatted with your pals in the chat room. Friendship is everything!" },
  { emoji:"🏆", label:"Champion",    desc:"You finished every chapter of a book without stopping. Amazing!" },
  { emoji:"💜", label:"Kind Heart",  desc:"You always say kind things in the chat. You make PagePals lovely!" },
  { emoji:"🌟", label:"Star Reader", desc:"You read 5 books! You are a total star reader!" },
  { emoji:"🎨", label:"Artist",      desc:"You drew a doodle and shared it with your pals. So creative!" },
  { emoji:"✏️", label:"Author",      desc:"You have so much imagination — a future author in the making!" },
];

const BAD_WORDS = ["hate","stupid","ugly","idiot","dumb","mean","shut up","loser","horrible","awful","nasty"];
const COLORS = ["#b56bff","#ff6eb4","#5bc8f5","#ff8fab","#ffe066","#111111","#ffffff"];
const AVATARS = ["🐘","🦊","🐱","🐰","🦄","🐸","🦋","🐼","🐨","🦁"];

export default function PagePals() {
  const [tab, setTab] = useState("books");
  const [ratings, setRatings] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [diaryEntries, setDiaryEntries] = useState([]);
  const [diaryInput, setDiaryInput] = useState("");
  const [diaryLocked, setDiaryLocked] = useState(true);
  const [pinInput, setPinInput] = useState("");
  const [pinSet, setPinSet] = useState("");
  const [joinDate] = useState(()=> {
    const d = new Date(); return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  });
  const [subDismissed, setSubDismissed] = useState(false);
  const [view, setView] = useState("shelf");
  const [activeBook, setActiveBook] = useState(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [pageIdx, setPageIdx] = useState(0);
  const [flipClass, setFlipClass] = useState("");
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [myName, setMyName] = useState("");
  const [myAvatar, setMyAvatar] = useState(AVATARS[0]);
  const [nameInput, setNameInput] = useState("");
  const [pickedAvatar, setPickedAvatar] = useState(AVATARS[0]);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const chatRef = useRef(null);
  const canvasRef = useRef(null);
  const [drawColor, setDrawColor] = useState(COLORS[0]);
  const [brushSize, setBrushSize] = useState(4);
  const [drawing, setDrawing] = useState(false);
  const lastPos = useRef({x:0,y:0});
  const [toast, setToast] = useState(false);
  const [reactions, setReactions] = useState({});

  // Poll shared chat
  useEffect(() => {
    const load = async () => {
      try { const r = await window.storage.get("pagepals-chat", true); if (r?.value) setMessages(JSON.parse(r.value)); } catch(e){}
    };
    load();
    const id = setInterval(load, 3000);
    return () => clearInterval(id);
  }, []);

  const prevCount = useRef(0);
  useEffect(() => {
    if (messages.length > prevCount.current && chatRef.current)
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    prevCount.current = messages.length;
  }, [messages]);

  useEffect(() => {
    if (tab === "doodle") {
      const cv = canvasRef.current;
      if (cv && !cv.dataset.ready) { cv.dataset.ready="1"; cv.width=cv.offsetWidth; cv.height=220; }
    }
  }, [tab]);

  const playFlip = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.08, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) * 0.3;
      const src = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass"; filter.frequency.value = 1200;
      src.buffer = buf; src.connect(filter); filter.connect(ctx.destination);
      src.start();
    } catch(e) {}
  };

  const flipTo = (newIdx, dir) => {
    playFlip();
    setFlipClass(dir==="next"?"flip-next":"flip-prev");
    setTimeout(()=>{ setPageIdx(newIdx); setFlipClass(""); }, 260);
  };

  const chapter = activeBook ? activeBook.chapters[activeChapterIdx] : null;
  const page = chapter ? chapter.pages[pageIdx] : null;
  const totalPages = chapter ? chapter.pages.length : 0;

  const addReaction = (msgId, emoji) => {
    setReactions(r => ({
      ...r,
      [msgId]: { ...(r[msgId]||{}), [emoji]: ((r[msgId]||{})[emoji]||0) + 1 }
    }));
  };

  const sendMsg = async () => {
    const text = chatInput.trim();
    if (!text || !myName) return;
    const clean = BAD_WORDS.some(w=>text.toLowerCase().includes(w));
    const msg = { id: Date.now(), name: myName, avatar: myAvatar, text, bad: clean };
    const updated = [...messages, msg];
    setMessages(updated);
    setChatInput("");
    if (!clean) {
      try { await window.storage.set("pagepals-chat", JSON.stringify(updated), true); } catch(e){}
    }
    if (clean) setTimeout(()=>setMessages(m=>m.filter(x=>x.id!==msg.id)), 1500);
  };

  const getPos = (e, cv) => {
    const r=cv.getBoundingClientRect(), s=e.touches?e.touches[0]:e;
    return [(s.clientX-r.left)*(cv.width/r.width),(s.clientY-r.top)*(cv.height/r.height)];
  };
  const startDraw = useCallback(e=>{ e.preventDefault(); setDrawing(true); const [x,y]=getPos(e,canvasRef.current); lastPos.current={x,y}; },[]);
  const doDraw = useCallback(e=>{
    e.preventDefault(); if(!drawing) return;
    const cv=canvasRef.current,ctx=cv.getContext("2d"),[x,y]=getPos(e,cv);
    ctx.strokeStyle=drawColor; ctx.lineWidth=brushSize; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(lastPos.current.x,lastPos.current.y); ctx.lineTo(x,y); ctx.stroke();
    lastPos.current={x,y};
  },[drawing,drawColor,brushSize]);
  const stopDraw = useCallback(()=>setDrawing(false),[]);

  const s = {
    wrap: { fontFamily:"'Nunito',sans-serif", background:"linear-gradient(160deg,#fce4f8,#e8d5ff,#d4eaff)", minHeight:"100vh", display:"flex", justifyContent:"center", padding:"16px 12px 40px" },
    phone: { width:"100%", maxWidth:680, background:"#fff8fe", borderRadius:32, overflow:"hidden", boxShadow:"0 8px 40px rgba(140,80,200,0.18)", border:"2px solid #e8c8f8" },
    topbar: { background:"linear-gradient(120deg,#bf5fff,#7b68ee,#5bbfff)", padding:"14px 18px", display:"flex", alignItems:"center", gap:10 },
    mascot: { fontSize:30 },
    title: { fontFamily:"'Fredoka One',cursive", fontSize:24, color:"white" },
    sub: { fontSize:11, color:"rgba(255,255,255,0.85)", marginLeft:"auto", fontWeight:700 },
    // badge banner
    banner: { background:"linear-gradient(135deg,#f3e8ff,#ffe8f5,#f3e8ff)", borderBottom:"2px solid #e8c8f8" },
    rope: { height:3, background:"repeating-linear-gradient(90deg,#c084d4 0,#c084d4 8px,#f3e8ff 8px,#f3e8ff 14px)" },
    badgeRow: { display:"flex", gap:8, padding:"8px 10px", overflowX:"auto", msOverflowStyle:"none", scrollbarWidth:"none" },
    badgeBtn: (active) => ({ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", background: active?"#ede0ff":"white", border: active?"2px solid #9b68ee":"2px solid #ddc8f8", borderRadius:10, padding:"5px 8px", minWidth:54, cursor:"pointer", fontFamily:"'Nunito',sans-serif", boxShadow:"0 2px 6px rgba(140,80,200,0.1)", transform: active?"scale(1.08)":"scale(1)", transition:"all 0.15s" }),
    badgeEmoji: { fontSize:18 },
    badgeLabel: { fontSize:9, fontWeight:800, color:"#7b40cc", marginTop:2, whiteSpace:"nowrap" },
    // badge info card
    infoCard: { margin:"0 12px 10px", background:"white", border:"2px solid #9b68ee", borderRadius:16, padding:"12px 14px", display:"flex", alignItems:"center", gap:12, boxShadow:"0 4px 16px rgba(140,80,200,0.15)", animation:"slidein 0.2s ease" },
    // nav
    nav: { display:"flex", background:"white", borderBottom:"2px solid #f0e0ff" },
    navBtn: (active) => ({ flex:1, padding:"10px 4px 8px", fontSize:10, fontFamily:"'Nunito',sans-serif", fontWeight:700, color: active?"#8a50e0":"#b08ec0", border:"none", background: active?"linear-gradient(to bottom,#faf5ff,white)":"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, borderBottom: active?"3px solid #8a50e0":"3px solid transparent" }),
    navIcon: { fontSize:20 },
    screen: { padding:16, minHeight:360 },
    sectionTitle: { fontFamily:"'Fredoka One',cursive", fontSize:18, color:"#7b40cc", marginBottom:14 },
    // books
    bookGrid: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12 },
    bookCard: { background:"white", borderRadius:18, border:"2px solid #eed8ff", padding:12, cursor:"pointer" },
    bookCover: { background:"linear-gradient(135deg,#f3e8ff,#ffe8f5)", borderRadius:12, height:88, display:"flex", alignItems:"center", justifyContent:"center", fontSize:42, marginBottom:9 },
    bookTitle: { fontSize:13, fontWeight:800, color:"#5e2da0", lineHeight:1.25 },
    bookTag: { fontSize:10, color:"#a060d0", background:"#f3e8ff", padding:"2px 9px", borderRadius:10, display:"inline-block", marginTop:5, fontWeight:700 },
    // back btn
    backBtn: { display:"flex", alignItems:"center", gap:5, fontSize:13, fontWeight:700, color:"#9060c8", border:"none", background:"none", cursor:"pointer", marginBottom:12, padding:0 },
    // chapter list
    chapterRow: { background:"white", borderRadius:14, border:"2px solid #eed8ff", padding:"12px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:11, marginBottom:9 },
    chapterInfo: { flex:1 },
    chapterNum: { fontSize:10, color:"#a080cc", fontWeight:700, textTransform:"uppercase", letterSpacing:0.5, marginBottom:2 },
    chapterName: { fontSize:13, fontWeight:800, color:"#5e2da0" },
    chapterPages: { fontSize:10, color:"#b090d0", fontWeight:600, marginTop:2 },
    // reader
    spine: { background:"linear-gradient(90deg,#c084d4,#9b68ee)", height:10, borderRadius:"6px 6px 0 0" },
    pageWrap: (fc) => ({ background:"#fffef5", borderLeft:"6px solid #d0a8f0", borderRight:"3px solid #e8d8ff", borderBottom:"4px solid #d0a8f0", borderRadius:"0 0 8px 8px", minHeight:340, padding:"22px 32px 20px 52px", display:"flex", flexDirection:"column", justifyContent:"flex-start", position:"relative", animation: fc?`${fc} 0.26s ease`:undefined, overflow:"hidden" }),
    pageLines: { position:"absolute", top:0, left:0, right:0, bottom:0, backgroundImage:"repeating-linear-gradient(transparent,transparent 27px,#c8d8ff 27px,#c8d8ff 28px)", backgroundPosition:"0 18px", pointerEvents:"none" },
    marginLine: { position:"absolute", top:0, bottom:0, left:34, width:2, background:"rgba(255,100,100,0.35)", pointerEvents:"none" },
    pageEmoji: { fontSize:44, marginBottom:10, position:"relative", zIndex:1, textAlign:"center" },
    pageText: { fontSize:21, lineHeight:"30px", color:"#1a1060", textAlign:"left", whiteSpace:"pre-line", position:"relative", zIndex:1, fontFamily:"'Caveat', cursive", fontWeight:500, letterSpacing:"0.3px" },
    pageControls: { display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:12 },
    flipBtn: (ghost, disabled) => ({ background: ghost?"white":"linear-gradient(120deg,#9b68ee,#bf5fff)", border: ghost?"2px solid #ddc8f8":"none", borderRadius:50, padding:"10px 18px", color: ghost?"#9060c8":"white", fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:800, cursor: disabled?"default":"pointer", opacity: disabled?0.3:1, transition:"opacity 0.15s" }),
    pageMid: { textAlign:"center", flex:1 },
    dots: { display:"flex", gap:5, justifyContent:"center", flexWrap:"wrap", maxWidth:100, margin:"0 auto 4px" },
    dot: (active) => ({ width:7, height:7, borderRadius:"50%", background: active?"#9b68ee":"#ddc8f8", cursor:"pointer", transform: active?"scale(1.4)":"scale(1)", transition:"all 0.2s" }),
    pageNum: { fontSize:11, color:"#b090d0", fontWeight:700 },
    // chat name picker
    namePicker: { padding:"24px 20px", display:"flex", flexDirection:"column", alignItems:"center", gap:16, minHeight:360, justifyContent:"center" },
    avatarGrid: { display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center" },
    avatarBtn: (sel) => ({ fontSize:28, width:48, height:48, borderRadius:"50%", border: sel?"3px solid #9b68ee":"3px solid #eed8ff", background: sel?"#f3e8ff":"white", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }),
    nameInput: { width:"100%", border:"2px solid #ddc8f8", borderRadius:16, padding:"12px 16px", fontSize:15, fontFamily:"'Nunito',sans-serif", fontWeight:700, outline:"none", color:"#3a1a60", textAlign:"center" },
    joinBtn: { background:"linear-gradient(120deg,#9b68ee,#bf5fff)", border:"none", borderRadius:22, padding:"13px 32px", color:"white", fontFamily:"'Nunito',sans-serif", fontSize:15, fontWeight:800, cursor:"pointer", width:"100%" },
    // chat
    chatScreen: { padding:16, display:"flex", flexDirection:"column" },
    chatHeader: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 },
    chatYou: { fontSize:12, color:"#9060c8", fontWeight:700, background:"#f3e8ff", padding:"4px 12px", borderRadius:20 },
    chatArea: { height:340, background:"white", borderRadius:18, border:"2px solid #eed8ff", padding:14, overflowY:"auto", marginBottom:10 },
    chatRow: (me) => ({ marginBottom:8, textAlign: me?"right":"left" }),
    sender: { fontSize:10, fontWeight:700, color:"#a080cc", marginBottom:2, padding:"0 4px" },
    bubble: (me, bad) => ({ display:"inline-block", maxWidth:"78%", padding:"9px 13px", borderRadius:16, fontSize:13, lineHeight:1.4, fontWeight:600, wordBreak:"break-word", background: bad?"#ff4466": me?"linear-gradient(120deg,#9b68ee,#bf5fff)":"#f0e6ff", color: me||bad?"white":"#4a1a90", borderBottomRightRadius: me?4:16, borderBottomLeftRadius: me?16:4, textDecoration: bad?"line-through":"none" }),
    chatInputRow: { display:"flex", gap:8 },
    chatInput: { flex:1, border:"2px solid #ddc8f8", borderRadius:22, padding:"10px 16px", fontSize:13, fontFamily:"'Nunito',sans-serif", fontWeight:600, outline:"none", color:"#3a1a60" },
    sendBtn: { background:"linear-gradient(120deg,#9b68ee,#bf5fff)", border:"none", borderRadius:22, padding:"10px 18px", color:"white", cursor:"pointer", fontSize:13, fontWeight:800, fontFamily:"'Nunito',sans-serif" },
    // doodle
    doodleTools: { display:"flex", gap:7, marginBottom:12, alignItems:"center", flexWrap:"wrap" },
    colorDot: (sel,c) => ({ width:28, height:28, borderRadius:"50%", cursor:"pointer", border: sel?"3px solid #5e2da0": c==="#ffffff"?"3px solid #ddc8f8":"3px solid transparent", transform: sel?"scale(1.15)":"scale(1)", background:c, boxShadow:"0 2px 5px rgba(0,0,0,0.12)", flexShrink:0 }),
    clearBtn: { fontSize:12, color:"#9060c8", background:"white", border:"2px solid #ddc8f8", borderRadius:10, padding:"5px 12px", cursor:"pointer", marginLeft:"auto", fontFamily:"'Nunito',sans-serif", fontWeight:700 },
    shareBtn: { fontSize:12, color:"white", background:"linear-gradient(120deg,#9b68ee,#bf5fff)", border:"none", borderRadius:10, padding:"5px 12px", cursor:"pointer", fontFamily:"'Nunito',sans-serif", fontWeight:700 },
    brushRow: { display:"flex", gap:8, marginBottom:10 },
    brushBtn: (sel) => ({ border:"2px solid", borderColor: sel?"#9b68ee":"#ddc8f8", background: sel?"#f0e6ff":"white", borderRadius:8, padding:"4px 10px", cursor:"pointer", fontSize:11, fontWeight:700, color: sel?"#5e2da0":"#9060c8", fontFamily:"'Nunito',sans-serif" }),
    canvas: { borderRadius:18, border:"2px solid #eed8ff", background:"white", cursor:"crosshair", display:"block", width:"100%", touchAction:"none" },
    // profile
    profileCard: { background:"white", borderRadius:22, border:"2px solid #eed8ff", padding:20, display:"flex", flexDirection:"column", alignItems:"center", gap:10 },
    avatar: { width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#d09aff,#7b68ee)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, boxShadow:"0 4px 16px rgba(140,80,200,0.25)" },
    profileName: { fontFamily:"'Fredoka One',cursive", fontSize:24, color:"#5e2da0" },
    detailRow: { display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1.5px solid #f5edff", fontSize:13, width:"100%" },
    detailLabel: { color:"#a880cc", fontWeight:600 },
    detailVal: { color:"#4a1a90", fontWeight:800 },
    badgesRow: { display:"flex", gap:8, marginTop:8, flexWrap:"wrap", justifyContent:"center" },
    profileBadge: { background:"linear-gradient(120deg,#f3e8ff,#ffe8f5)", borderRadius:22, padding:"6px 14px", fontSize:11, color:"#6a30a0", fontWeight:700, border:"1.5px solid #e0c8f8" },
  };

  const isBooks = tab==="books";
  const isChat = tab==="chat";
  const isDoodle = tab==="doodle";
  const isProfile = tab==="profile";
  const isDiary = tab==="diary";
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div style={{...s.wrap, ...(fullscreen ? {position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:9999,padding:0,background:"linear-gradient(160deg,#fce4f8,#e8d5ff,#d4eaff)",overflowY:"auto"} : {})}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&family=Caveat:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes flip-next { 0%{transform:rotateY(0) scaleX(1);opacity:1} 45%{transform:rotateY(-18deg) scaleX(0.82);opacity:0.4} 100%{transform:rotateY(0) scaleX(1);opacity:1} }
        @keyframes flip-prev { 0%{transform:rotateY(0) scaleX(1);opacity:1} 45%{transform:rotateY(18deg) scaleX(0.82);opacity:0.4} 100%{transform:rotateY(0) scaleX(1);opacity:1} }
        @keyframes slidein { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        .mascot { animation: bounce 2s infinite; }
        .pp-chat-input:focus { border-color: #9b68ee !important; }
        .pp-chat-input::placeholder { color: #c0a0d8; }
        .pp-badge-row::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{...s.phone, ...(fullscreen ? {maxWidth:"100%",borderRadius:0,minHeight:"100vh"} : {})}}>

        {/* TOP BAR */}
        <div style={s.topbar}>
          <span className="mascot" style={s.mascot}>🐘</span>
          <span style={s.title}>PagePals</span>
          <span style={s.sub}>📚 Book Club for Girls</span>
          <button onClick={()=>setFullscreen(f=>!f)} style={{marginLeft:10,background:"rgba(255,255,255,0.25)",border:"none",borderRadius:10,padding:"5px 10px",color:"white",fontSize:16,cursor:"pointer",fontWeight:800}}>
            {fullscreen ? "✕ Exit" : "⛶ Full Screen"}
          </button>
        </div>

        {/* BADGE BANNER */}
        <div style={s.banner}>
          <div style={s.rope} />
          <div className="pp-badge-row" style={s.badgeRow}>
            {BADGES.map((b,i)=>(
              <button key={i} style={s.badgeBtn(selectedBadge?.label===b.label)}
                onClick={()=>setSelectedBadge(selectedBadge?.label===b.label ? null : b)}>
                <span style={s.badgeEmoji}>{b.emoji}</span>
                <span style={s.badgeLabel}>{b.label}</span>
              </button>
            ))}
          </div>
          <div style={s.rope} />
        </div>

        {/* BADGE INFO CARD */}
        {selectedBadge && (
          <div style={s.infoCard}>
            <span style={{fontSize:34}}>{selectedBadge.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Fredoka One',cursive", fontSize:15, color:"#5e2da0", marginBottom:3}}>{selectedBadge.label}</div>
              <div style={{fontSize:12, color:"#7040a0", fontWeight:600, lineHeight:1.5}}>{selectedBadge.desc}</div>
            </div>
            <button onClick={()=>setSelectedBadge(null)} style={{background:"none",border:"none",fontSize:18,cursor:"pointer",color:"#c0a0d8",padding:4,flexShrink:0}}>✕</button>
          </div>
        )}

        {/* NAV */}
        <div style={s.nav}>
          {[["books","📚","Books"],["chat","💬","Chat"],["doodle","🎨","Doodle"],["profile","🌟","Me"],["diary","🔒","Diary"]].map(([id,icon,label])=>(
            <button key={id} style={s.navBtn(tab===id||(view!=="shelf"&&id==="books"))}
              onClick={()=>{ setView("shelf"); setTab(id); }}>
              <span style={s.navIcon}>{icon}</span>{label}
            </button>
          ))}
        </div>

        {/* SHELF */}
        {isBooks && view==="shelf" && (
          <div style={s.screen}>
            <div style={s.sectionTitle}>Books for you 🎀</div>
            <div style={s.bookGrid}>
              {BOOKS.map(b=>(
                <div key={b.id} style={s.bookCard} onClick={()=>{ setActiveBook(b); setView("chapters"); }}>
                  <div style={s.bookCover}>{b.emoji}</div>
                  <div style={s.bookTitle}>{b.title}</div>
                  <span style={s.bookTag}>{b.chapters.length} chapters</span>
                  <div style={{marginTop:6, display:"flex", gap:2}} onClick={e=>e.stopPropagation()}>
                    {[1,2,3,4,5].map(star=>(
                      <span key={star} style={{fontSize:16, cursor:"pointer", color: (ratings[b.id]||0)>=star ? "#f59e0b" : "#ddc8f8", transition:"color 0.1s"}}
                        onClick={e=>{ e.stopPropagation(); setRatings(r=>({...r,[b.id]:star})); }}>★</span>
                    ))}
                  </div>
                  {bookmarks[b.id] && (
                    <div style={{marginTop:5, fontSize:10, color:"white", background:"linear-gradient(120deg,#9b68ee,#bf5fff)", borderRadius:10, padding:"3px 8px", fontWeight:800, cursor:"pointer"}}
                      onClick={e=>{ e.stopPropagation(); setActiveBook(b); setActiveChapterIdx(bookmarks[b.id].chapterIdx); setPageIdx(bookmarks[b.id].pageIdx); setView("reading"); }}>
                      🔖 Continue reading
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHAPTER LIST */}
        {isBooks && view==="chapters" && activeBook && (
          <div style={s.screen}>
            <button style={s.backBtn} onClick={()=>setView("shelf")}>← Back to books</button>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#5e2da0",marginBottom:4}}>{activeBook.emoji} {activeBook.title}</div>
            <div style={{fontSize:11,color:"#a080cc",fontWeight:700,marginBottom:14}}>{activeBook.chapters.length} chapters 📖</div>
            {activeBook.chapters.map((ch,i)=>(
              <div key={i} style={s.chapterRow} onClick={()=>{ setActiveChapterIdx(i); setPageIdx(0); setView("reading"); }}>
                <span style={{fontSize:24,flexShrink:0}}>{ch.emoji}</span>
                <div style={s.chapterInfo}>
                  <div style={s.chapterNum}>Chapter {i+1}</div>
                  <div style={s.chapterName}>{ch.title}</div>
                  <div style={s.chapterPages}>{ch.pages.length} pages</div>
                </div>
                <span style={{fontSize:18,color:"#c0a0e0"}}>›</span>
              </div>
            ))}
          </div>
        )}

        {/* READER */}
        {isBooks && view==="reading" && chapter && page && (
          <div style={s.screen}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <button style={{...s.backBtn,margin:0}} onClick={()=>setView("chapters")}>← Chapters</button>
              <div style={{background:"linear-gradient(120deg,#f3e8ff,#ffe8f5)",border:"1.5px solid #ddc8f8",borderRadius:20,padding:"4px 10px",fontSize:11,fontWeight:800,color:"#7b40cc"}}>
                {chapter.emoji} Ch.{activeChapterIdx+1}
              </div>
              <button style={{marginLeft:"auto", background: bookmarks[activeBook.id]?.chapterIdx===activeChapterIdx&&bookmarks[activeBook.id]?.pageIdx===pageIdx ? "linear-gradient(120deg,#9b68ee,#bf5fff)" : "white", border:"2px solid #ddc8f8", borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:800, color: bookmarks[activeBook.id]?.chapterIdx===activeChapterIdx&&bookmarks[activeBook.id]?.pageIdx===pageIdx ? "white" : "#9060c8", cursor:"pointer", fontFamily:"'Nunito',sans-serif"}}
                onClick={()=>setBookmarks(bm=>({...bm,[activeBook.id]:{chapterIdx:activeChapterIdx,pageIdx}}))}>
                🔖 {bookmarks[activeBook.id]?.chapterIdx===activeChapterIdx&&bookmarks[activeBook.id]?.pageIdx===pageIdx ? "Saved!" : "Bookmark"}
              </button>
            </div>
            <div style={s.spine} />
            <div style={s.pageWrap(flipClass)}>
              <div style={s.pageLines} />
              <div style={s.marginLine} />
              <div style={{...s.pageEmoji, textAlign:"center", marginLeft:"-24px"}}>{page.emoji}</div>
              <div style={s.pageText}>{page.text}</div>
            </div>
            <div style={s.pageControls}>
              <button style={s.flipBtn(true, pageIdx===0&&activeChapterIdx===0)}
                disabled={pageIdx===0&&activeChapterIdx===0}
                onClick={()=>{
                  if(pageIdx>0){ flipTo(pageIdx-1,"prev"); }
                  else if(activeChapterIdx>0){
                    const prev=activeBook.chapters[activeChapterIdx-1];
                    setActiveChapterIdx(activeChapterIdx-1);
                    setFlipClass("flip-prev");
                    setTimeout(()=>{ setPageIdx(prev.pages.length-1); setFlipClass(""); },260);
                  }
                }}>← Back</button>
              <div style={s.pageMid}>
                <div style={s.dots}>
                  {chapter.pages.map((_,i)=>(
                    <div key={i} style={s.dot(i===pageIdx)} onClick={()=>flipTo(i,i>pageIdx?"next":"prev")} />
                  ))}
                </div>
                <div style={s.pageNum}>Page {pageIdx+1} of {totalPages}</div>
              </div>
              <button style={s.flipBtn(false, pageIdx===totalPages-1&&activeChapterIdx===activeBook.chapters.length-1)}
                disabled={pageIdx===totalPages-1&&activeChapterIdx===activeBook.chapters.length-1}
                onClick={()=>{
                  if(pageIdx<totalPages-1){ flipTo(pageIdx+1,"next"); }
                  else if(activeChapterIdx<activeBook.chapters.length-1){
                    setActiveChapterIdx(activeChapterIdx+1);
                    setFlipClass("flip-next");
                    setTimeout(()=>{ setPageIdx(0); setFlipClass(""); },260);
                  }
                }}>Next →</button>
            </div>
          </div>
        )}

        {/* CHAT NAME PICKER */}
        {isChat && !myName && (
          <div style={s.namePicker}>
            <div style={{fontSize:48}}>💬</div>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:22,color:"#5e2da0",textAlign:"center"}}>Join the chat room!</div>
            <div style={{fontSize:13,color:"#a080cc",fontWeight:600,textAlign:"center"}}>Pick your animal and enter your name</div>
            <div style={s.avatarGrid}>
              {AVATARS.map(a=>(
                <button key={a} style={s.avatarBtn(pickedAvatar===a)} onClick={()=>setPickedAvatar(a)}>{a}</button>
              ))}
            </div>
            <input className="pp-chat-input" style={s.nameInput} placeholder="Your name..."
              value={nameInput} onChange={e=>setNameInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&nameInput.trim()&&(setMyName(nameInput.trim()),setMyAvatar(pickedAvatar))}
              maxLength={20} />
            <button style={s.joinBtn} onClick={()=>{ if(nameInput.trim()){ setMyName(nameInput.trim()); setMyAvatar(pickedAvatar); } }}>
              Join PagePals Chat! 🎀
            </button>
          </div>
        )}

        {/* CHAT */}
        {isChat && myName && (
          <div style={s.chatScreen}>
            <div style={s.chatHeader}>
              <div style={s.sectionTitle}>Chat 💬</div>
              <div style={s.chatYou}>{myAvatar} {myName}</div>
            </div>
            <div style={s.chatArea} ref={chatRef}>
              {messages.length===0 && (
                <div style={{textAlign:"center",color:"#c0a0d8",fontSize:13,fontWeight:700,padding:"20px 0"}}>No messages yet — say hello! 👋</div>
              )}
              {messages.map(m=>(
                <div key={m.id} style={s.chatRow(m.name===myName)}>
                  {m.name!==myName && <div style={s.sender}>{m.avatar} {m.name}</div>}
                  <div style={s.bubble(m.name===myName, m.bad)}>{m.text}</div>
                  <div style={{display:"flex", gap:3, marginTop:3, justifyContent: m.name===myName?"flex-end":"flex-start"}}>
                    {["😂","❤️","👍","😮","🎀"].map(emoji=>(
                      <button key={emoji} style={{background:"white", border:"1.5px solid #eed8ff", borderRadius:20, padding:"1px 6px", fontSize:11, cursor:"pointer", fontFamily:"'Nunito',sans-serif", fontWeight:700, color:"#9060c8"}}
                        onClick={()=>addReaction(m.id, emoji)}>
                        {emoji}{reactions[m.id]?.[emoji] ? ` ${reactions[m.id][emoji]}` : ""}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={s.chatInputRow}>
              <input className="pp-chat-input" style={s.chatInput}
                value={chatInput} onChange={e=>setChatInput(e.target.value)}
                placeholder="Say anything! 🎀"
                onKeyDown={e=>e.key==="Enter"&&sendMsg()} />
              <button style={s.sendBtn} onClick={sendMsg}>Send</button>
            </div>
          </div>
        )}

        {/* DOODLE */}
        {isDoodle && (
          <div style={s.screen}>
            <div style={s.sectionTitle}>Doodle pad 🎨</div>
            <div style={s.doodleTools}>
              {COLORS.map(c=>(
                <div key={c} style={s.colorDot(drawColor===c,c)} onClick={()=>setDrawColor(c)} />
              ))}
              <button style={s.clearBtn} onClick={()=>{ const cv=canvasRef.current; cv.getContext("2d").clearRect(0,0,cv.width,cv.height); }}>Clear</button>
              <button style={s.shareBtn} onClick={()=>{ setToast(true); setTimeout(()=>setToast(false),2500); }}>Share 🎀</button>
            </div>
            <div style={s.brushRow}>
              {[[2,"Thin"],[4,"Normal"],[8,"Thick"],[14,"Chonky"]].map(([sz,l])=>(
                <button key={sz} style={s.brushBtn(brushSize===sz)} onClick={()=>setBrushSize(sz)}>{l}</button>
              ))}
            </div>
            <canvas ref={canvasRef} style={s.canvas}
              onMouseDown={startDraw} onMouseMove={doDraw} onMouseUp={stopDraw} onMouseLeave={stopDraw}
              onTouchStart={startDraw} onTouchMove={doDraw} onTouchEnd={stopDraw} />
          </div>
        )}

        {/* PROFILE */}
        {isProfile && (
          <div style={s.screen}>
            <div style={s.sectionTitle}>My profile 🌟</div>
            <div style={s.profileCard}>
              <div style={s.avatar}>{myName?myAvatar:"🐘"}</div>
              <div style={s.profileName}>{myName||"Abigail"}</div>
              <div style={{width:"100%"}}>
                {[["Favourite animal","Elephant 🐘"],["Favourite book","Diary of a Wimpy Kid"],["Books read","3 📚"],["Pals","2 friends 🎀"]].map(([l,v])=>(
                  <div key={l} style={s.detailRow}>
                    <span style={s.detailLabel}>{l}</span>
                    <span style={s.detailVal}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={s.badgesRow}>
                <div style={s.profileBadge}>⭐ First read</div>
                <div style={s.profileBadge}>📚 Bookworm</div>
                <div style={s.profileBadge}>😂 Laugh out loud</div>
              </div>
            </div>


            {/* SUBSCRIPTION REMINDER */}
            {!subDismissed && (
              <div style={{marginTop:16, background:"linear-gradient(135deg,#fff0f0,#ffe8f5)", border:"2px solid #ffb3c6", borderRadius:20, padding:18, textAlign:"center"}}>
                <div style={{fontSize:32, marginBottom:6}}>⏰</div>
                <div style={{fontFamily:"'Fredoka One',cursive", fontSize:17, color:"#c0165a", marginBottom:6}}>PagePals Membership</div>
                <div style={{fontSize:13, color:"#9060c8", fontWeight:600, marginBottom:4, lineHeight:1.5}}>
                  You joined on <strong>{joinDate}</strong>
                </div>
                <div style={{fontSize:13, color:"#9060c8", fontWeight:600, marginBottom:14, lineHeight:1.5}}>
                  After 1 month a reminder will pop up to renew for <strong>£2</strong> to keep reading! 🎀
                </div>
                <div style={{background:"white", border:"2px solid #ffb3c6", borderRadius:14, padding:"10px 14px", fontSize:13, color:"#c0165a", fontWeight:700, marginBottom:12}}>
                  💜 PagePals membership: £2 / month
                </div>
                <button style={{background:"linear-gradient(120deg,#ff6eb4,#bf5fff)", border:"none", borderRadius:22, padding:"11px 0", color:"white", fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:800, cursor:"pointer", width:"100%", marginBottom:8}}
                  onClick={()=>alert("Thanks for being a PagePals member! 🐘🎀 Ask a grown up to pay £2 to keep your membership going!")}>
                  💳 Renew for £2
                </button>
                <button style={{background:"none", border:"none", fontSize:12, color:"#c0a0d8", fontWeight:700, cursor:"pointer", fontFamily:"'Nunito',sans-serif"}}
                  onClick={()=>setSubDismissed(true)}>Remind me later</button>
              </div>
            )}

            {/* TELL A FRIEND */}
            <div style={{marginTop:16, background:"linear-gradient(135deg,#f3e8ff,#ffe8f5)", border:"2px solid #ddc8f8", borderRadius:20, padding:18, textAlign:"center"}}>
              <div style={{fontSize:36, marginBottom:6}}>🎀</div>
              <div style={{fontFamily:"'Fredoka One',cursive", fontSize:18, color:"#5e2da0", marginBottom:6}}>Tell a Friend!</div>
              <div style={{fontSize:13, color:"#9060c8", fontWeight:600, marginBottom:14, lineHeight:1.5}}>
                Know someone who loves books? Send them this message! 📚
              </div>
              <div style={{background:"white", border:"2px solid #ddc8f8", borderRadius:14, padding:"12px 14px", fontSize:13, color:"#3a1a60", fontWeight:600, lineHeight:1.6, marginBottom:12, textAlign:"left", fontFamily:"'Caveat',cursive", fontSize:16}}>
                "Hey! 🐘 Have you heard of PagePals? It's an amazing online book club for girls with funny stories, a doodle pad, chat and a secret diary! You should try it! 📚🎀"
              </div>
              <button style={{background:"linear-gradient(120deg,#9b68ee,#bf5fff)", border:"none", borderRadius:22, padding:"13px 0", color:"white", fontFamily:"'Nunito',sans-serif", fontSize:15, fontWeight:800, cursor:"pointer", width:"100%", marginBottom:8}}
                onClick={()=>{
                  const msg = "Hey! 🐘 Have you heard of PagePals? It's an amazing online book club for girls with funny stories, a doodle pad, chat and a secret diary! You should try it! 📚🎀";
                  if(navigator.share){ navigator.share({ title:"PagePals 📚", text:msg }); }
                  else { navigator.clipboard.writeText(msg).then(()=>alert("Copied! Now paste it and send to your friend! 🎀")); }
                }}>
                📲 Share with a friend!
              </button>
              <button style={{background:"white", border:"2px solid #ddc8f8", borderRadius:22, padding:"11px 0", color:"#9060c8", fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:800, cursor:"pointer", width:"100%"}}
                onClick={()=>{
                  const msg = "Hey! 🐘 Have you heard of PagePals? It's an amazing online book club for girls with funny stories, a doodle pad, chat and a secret diary! You should try it! 📚🎀";
                  navigator.clipboard.writeText(msg).then(()=>alert("Copied! Now paste it and send to your friend! 🎀")).catch(()=>alert("Copy this message and send it to your friend! 🎀"));
                }}>
                📋 Copy message
              </button>
            </div>
          </div>
        )}

        {/* SECRET DIARY */}
        {isDiary && (
          <div style={s.screen}>
            <div style={s.sectionTitle}>🔒 My Secret Diary</div>
            {diaryLocked ? (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:14,paddingTop:20}}>
                <div style={{fontSize:64}}>🔒</div>
                <div style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#5e2da0",textAlign:"center"}}>
                  {pinSet ? "Enter your PIN to unlock" : "Create a secret PIN"}
                </div>
                <div style={{fontSize:13,color:"#a080cc",fontWeight:600,textAlign:"center"}}>
                  {pinSet ? "Only YOU know the PIN! 🤫" : "Pick 4 numbers nobody else knows!"}
                </div>
                <div style={{display:"flex",gap:8}}>
                  {[1,2,3,4].map(i=>(
                    <div key={i} style={{width:48,height:48,borderRadius:12,border:"2px solid #ddc8f8",background:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,color:"#5e2da0"}}>
                      {pinInput.length>=i?"●":""}
                    </div>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,width:180}}>
                  {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((n,i)=>(
                    <button key={i} style={{padding:"12px 0",borderRadius:12,border:"2px solid #ddc8f8",background:"white",fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:18,color:"#5e2da0",cursor:n===""?"default":"pointer",opacity:n===""?0:1}}
                      onClick={()=>{
                        if(n==="⌫") setPinInput(p=>p.slice(0,-1));
                        else if(n!=="" && pinInput.length<4) {
                          const next = pinInput+n;
                          setPinInput(next);
                          if(next.length===4){
                            if(!pinSet){ setPinSet(next); setDiaryLocked(false); setPinInput(""); }
                            else if(next===pinSet){ setDiaryLocked(false); setPinInput(""); }
                            else { setPinInput(""); }
                          }
                        }
                      }}>{n}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontSize:13,color:"#a080cc",fontWeight:700}}>Just for you 🤫 Nobody else can read this!</div>
                  <button style={{background:"none",border:"2px solid #ddc8f8",borderRadius:10,padding:"4px 10px",fontSize:12,fontWeight:700,color:"#9060c8",cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}
                    onClick={()=>setDiaryLocked(true)}>🔒 Lock</button>
                </div>
                <div style={{background:"#fffef5",borderLeft:"6px solid #d0a8f0",borderRight:"3px solid #e8d8ff",borderBottom:"4px solid #d0a8f0",borderRadius:8,minHeight:200,padding:"16px 16px 16px 40px",position:"relative",marginBottom:12,backgroundImage:"repeating-linear-gradient(transparent,transparent 27px,#c8d8ff 27px,#c8d8ff 28px)",backgroundPosition:"0 18px"}}>
                  <div style={{position:"absolute",top:0,bottom:0,left:32,width:2,background:"rgba(255,100,100,0.35)"}}/>
                  {diaryEntries.length===0 && <div style={{color:"#c0a0d8",fontSize:15,fontFamily:"'Caveat',cursive",paddingTop:4}}>Write your first secret here... 🤫</div>}
                  {diaryEntries.map((e,i)=>(
                    <div key={i} style={{marginBottom:12,paddingBottom:12,borderBottom:i<diaryEntries.length-1?"1px dashed #e8d8ff":"none"}}>
                      <div style={{fontSize:10,color:"#b090d0",fontWeight:700,marginBottom:3}}>{e.date}</div>
                      <div style={{fontSize:18,fontFamily:"'Caveat',cursive",color:"#1a1060",lineHeight:1.6}}>{e.text}</div>
                    </div>
                  ))}
                </div>
                <textarea style={{width:"100%",border:"2px solid #ddc8f8",borderRadius:14,padding:"10px 14px",fontSize:16,fontFamily:"'Caveat',cursive",color:"#3a1a60",outline:"none",resize:"none",minHeight:80,marginBottom:8}}
                  placeholder="Dear diary..." value={diaryInput} onChange={e=>setDiaryInput(e.target.value)} />
                <button style={{background:"linear-gradient(120deg,#9b68ee,#bf5fff)",border:"none",borderRadius:22,padding:"11px 0",color:"white",fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:800,cursor:"pointer",width:"100%"}}
                  onClick={()=>{
                    if(!diaryInput.trim()) return;
                    setDiaryEntries(d=>[...d,{text:diaryInput.trim(),date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}]);
                    setDiaryInput("");
                  }}>Write it in my diary ✏️</button>
              </div>
            )}
          </div>
        )}

      </div>

      {toast && (
        <div style={{position:"fixed",bottom:30,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(120deg,#9b68ee,#bf5fff)",color:"white",padding:"12px 24px",borderRadius:20,fontFamily:"'Nunito',sans-serif",fontWeight:700,fontSize:14,boxShadow:"0 4px 20px rgba(140,80,200,0.3)",zIndex:999}}>
          Your doodle has been shared! 🎀🐘
        </div>
      )}
    </div>
  );
}
