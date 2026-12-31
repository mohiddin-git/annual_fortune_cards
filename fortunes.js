/* Stable, versioned deck. Do not reorder existing entries or change the seed algorithm. */
(function (root) {
  'use strict';
  const themes = [
    { name:'New beginnings', icon:'sunrise', colors:['#162a3b','#b35445','#ffd39c'], entries:`First Light|A fresh start may arrive disguised as an ordinary morning. Make room for it.
Open Door|An opportunity you once overlooked could become your most interesting direction.
Clean Slate|Release one old expectation and make space for something more fitting.
The First Step|A small beginning could turn into the year's most meaningful adventure.
Unwritten Page|You have permission to write a different chapter from the one you expected.
Morning Horizon|The next horizon becomes clearer when you move toward what excites you.
Fresh Air|A change of routine may reveal a possibility that has been nearby all along.
New Compass|The direction that feels honest may prove more useful than the familiar map.
Seed of Change|One brave decision can plant the beginning of a different year.
The Threshold|A moment of uncertainty may be the doorway to something worth exploring.
Dawn Promise|What feels unfinished today can become a beautiful beginning tomorrow.
A Different Road|Taking the less familiar route could teach you something valuable about yourself.
The New Chapter|Your next chapter need not resemble the last. Start with curiosity.
Opening Bloom|An idea you have quietly nurtured may finally be ready to see the light.
Beyond Yesterday|The past can inform your choices without deciding your future.
Bright Beginning|Give yourself a chance to be new at something. Discovery is its own reward.
The First Spark|An unexpected conversation could inspire a project you are eager to begin.
Morning Tide|A gentle reset may give you the energy to make a meaningful change.
Fresh Footprints|A new habit could become a quiet turning point over the coming months.
The Welcome|Say yes to a beginning that feels both exciting and genuinely right.
Sunlit Path|Follow the small signs of progress rather than waiting for perfect certainty.
Empty Canvas|You may find joy in building something without a script.
The Return|A forgotten interest could return with fresh meaning and new possibilities.
New Roots|What you begin with care now may become a source of stability later.
Daybreak|Trust that a new season can begin before all the answers are visible.` },
    { name:'Courage', icon:'flame', colors:['#321b35','#a63f42','#ffc680'], entries:`Inner Flame|Your courage may show up as a quiet yes when fear expects a no.
Brave Heart|The conversation you have been avoiding could open the way to greater freedom.
Steady Fire|Small acts of bravery can add up to a confidence you did not know you had.
The Leap|You do not need perfect confidence to take a thoughtful next step.
Unshaken|A challenge may reveal a strength that has been growing unnoticed.
Bold Horizon|Give your boldest reasonable idea the attention it deserves.
The Lion Within|Stand up for what matters with warmth and conviction.
Against the Wind|A difficult moment can become a reminder of how far you have come.
Firekeeper|Protect the passion that makes your life feel more like your own.
The Brave Choice|Choose the path that respects your values, even when it is unfamiliar.
Fearless Bloom|Try something that makes you a beginner again. Growth awaits in the practice.
The Spark Within|A little courage at the right time may change the tone of your year.
Rising Embers|What once discouraged you could become fuel for a wiser attempt.
True North|Let your principles guide you when outside opinions become loud.
The Climb|You may discover that progress matters more than appearing fearless.
Wild Resolve|A long-held ambition deserves a practical and courageous first move.
A Stronger Voice|Your ideas may be heard more clearly when you stop apologizing for having them.
The Challenger|Meet a setback as an invitation to learn a new approach.
Brave Enough|You are allowed to make a meaningful choice without everyone agreeing.
Flame of Resolve|Consistency can carry you through moments when motivation fades.
The Stand|A respectful boundary could become one of your proudest decisions.
Heart of Fire|Let enthusiasm be a reason to prepare, not a reason to rush.
The Turning Point|One honest act of courage may help you reclaim your direction.
Golden Nerve|An unfamiliar responsibility could become a chance to prove your capabilities to yourself.
The Bold Quiet|Courage need not be dramatic. A calm decision can be powerful.` },
    { name:'Connection', icon:'hearts', colors:['#32243d','#9c4e71','#ffc4bc'], entries:`Kindred Souls|A sincere connection may grow from an unexpected encounter.
Open Heart|Make room for people who make it easier to be yourself.
The Reunion|An old friendship could find new warmth through a simple message.
Shared Light|The joy you share with others may return in surprising ways.
The Bridge|A thoughtful conversation could bring two different perspectives closer.
Warm Welcome|Someone new may remind you of the beauty of being understood.
Gentle Bonds|Nurture relationships that make ordinary days feel special.
The Listener|Listening without rushing to answer may create a deeper connection.
Two Lanterns|Mutual encouragement could brighten a path for both you and someone dear.
Heartstrings|A small gesture of affection may mean more than you imagine.
The Invitation|Accept a genuine invitation that aligns with your energy and interests.
The Circle|Your community may grow through a shared curiosity or purpose.
Quiet Affection|Notice the people who show care through steady, ordinary actions.
Kind Words|A heartfelt compliment could be the start of a warmer relationship.
Togetherness|Shared experiences may become the most cherished memories of this year.
The Olive Branch|Where it feels safe, a gentle attempt at understanding may ease an old tension.
Rose Light|Let affection develop at a pace that feels comfortable and mutual.
The Gathering|A small gathering could introduce you to a meaningful new friendship.
Love in Motion|An act of kindness may ripple further than you can see.
The Heart's Home|Seek company that welcomes your real self, not just your best moments.
A Shared Dream|A common goal may draw you closer to someone you respect.
The Warm Thread|Stay in touch with the people whose presence nourishes your life.
Mutual Light|A balanced partnership may inspire you both to grow.
The Gentle Yes|Choose connections where your yes and your no are equally respected.
Hearts Aligned|An honest exchange may bring a new sense of closeness.` },
    { name:'Growth', icon:'tree', colors:['#123b36','#397d5e','#e0ef9e'], entries:`Deep Roots|The effort you invest in yourself may become a steady source of strength.
The Sapling|Give a new skill time to take root before expecting impressive results.
Green Canopy|Small improvements can create a surprisingly different landscape over time.
Patient Bloom|Your progress deserves appreciation even before the results become visible.
The Garden|What you nurture consistently may reward you with quiet abundance.
New Leaves|A fresh perspective could make an old challenge easier to approach.
Rooted Wisdom|Learn from the past while giving yourself room to grow beyond it.
The Orchard|One thoughtful habit may produce benefits in several areas of life.
Growing Season|This year may reward the patient work that no one else sees.
The Climbing Vine|Find support that helps your ambition grow in a healthy direction.
Seedling|A modest experiment could turn into an ability you are proud of.
The Green Way|Make decisions that help your future self thrive, not just cope.
Branching Out|Learning outside your usual interests may open a rewarding new door.
The Moss Path|Slow and steady progress may be more sustainable than a sudden sprint.
The Tall Tree|Stay grounded in your values as your responsibilities expand.
Living Roots|A routine you enjoy could make lasting growth feel natural.
The Wild Garden|Allow a few unexpected interests to flourish alongside your plans.
The Harvest Seed|Invest effort where there is room for meaningful development.
Forest Light|A mentor or useful resource may bring clarity to your learning.
Green Renewal|Give yourself permission to outgrow a goal that no longer fits.
The Bud|A small success could encourage you to pursue a larger one.
Growing Together|Learning alongside others may make a difficult skill feel accessible.
The Banyan|A strong foundation may support possibilities you cannot yet imagine.
The Sprout|Begin with what you can manage today, then build gradually.
Evergreen|The lessons you practice repeatedly may become your lasting advantage.` },
    { name:'Adventure', icon:'compass', colors:['#142b49','#326986','#ffd18b'], entries:`The Compass|A new experience may help you discover what you genuinely enjoy.
Far Horizon|Leave a little room in your plans for a wonderful surprise.
The Explorer|Curiosity could lead you toward a rewarding place, skill, or friendship.
North Star|Let your sense of wonder guide a thoughtful adventure.
The Journey|A change of scenery may renew your appreciation for everyday life.
Beyond the Map|The most memorable part of a plan may be the part you did not plan.
Trailblazer|A new route could reveal a side of yourself you rarely get to meet.
The Open Road|Consider exploring somewhere that has quietly intrigued you.
The Wayfinder|When the route changes, curiosity may help you find another way.
The Wanderer|Exploration can begin close to home. Look at familiar places with new eyes.
Blue Distance|A long-held dream may become more approachable with a realistic plan.
The First Voyage|An experience outside your comfort zone could become a treasured memory.
The Trailhead|Make time for a small adventure rather than waiting for a perfect occasion.
Uncharted|A different perspective may appear when you step away from your usual surroundings.
The Passage|A journey may offer a lesson that stays long after you return.
Wild Horizon|Balance your desire for discovery with care for your wellbeing.
The Road Less Taken|Try an alternative route when your usual approach feels stale.
A Distant Light|Something new could be closer and more attainable than you think.
The Explorer's Gift|Bring curiosity home from every experience, even the ordinary ones.
The Crossing|A change in plans may create an opportunity to explore.
The Trail Star|A shared adventure could strengthen a meaningful relationship.
Open Sky|A little freedom in your schedule may invite unexpected delight.
The Mapmaker|Design an adventure that reflects your interests, not someone else's expectations.
The Lighthouse|Preparation can make a new experience feel more freeing.
Homeward Star|Exploring the world may deepen your appreciation for what you already have.` },
    { name:'Abundance', icon:'coins', colors:['#29352c','#82713e','#fbe3a0'], entries:`Golden Harvest|Thoughtful effort may bring rewards in forms you did not expect.
The Treasure|Notice the resources, skills, and relationships already enriching your life.
The Full Basket|A season of consistency could bring a satisfying sense of plenty.
Golden Seeds|Small, wise choices may lay the groundwork for greater security.
The Gift|Generosity within your means may create a memorable moment of joy.
The Open Palm|Be willing to receive help as graciously as you offer it.
The Golden Hour|A promising opportunity may deserve careful consideration and preparation.
The Orchard Gate|A skill you develop could become a useful resource in the future.
Quiet Prosperity|Progress may look like greater peace of mind rather than dramatic change.
The Coin of Care|Give attention to the small decisions that support long-term wellbeing.
The Richness Within|Your knowledge and experience are valuable resources worth recognizing.
The Wheat Field|Consistent work may bring a sense of satisfaction that lasts.
The Golden Thread|Look for opportunities that align with both your values and your practical needs.
The Lantern of Plenty|A simpler approach may help you appreciate what you have.
Full Moon Gold|The reward for patient effort may arrive in an unexpected form.
The Generous Table|Shared meals, stories, and time may be among your richest experiences.
A Little More|An achievable improvement can be more valuable than an impressive promise.
The Worthy Goal|Invest time in something that brings meaning as well as practical benefits.
The Golden Key|A useful connection or skill may help unlock a new opportunity.
The Treasure Chest|Remember to notice the progress you once hoped to make.
The Garden of Gold|Careful planning may give you more room for the things you love.
The Bountiful Day|An ordinary day could contain more joy than you anticipated.
The Quiet Reward|Celebrate the habits that are helping you build a steadier future.
The Gatherer|Gather experiences, knowledge, and meaningful moments as carefully as possessions.
The Golden Season|Your greatest sense of abundance may come from choosing what truly matters.` },
    { name:'Peace', icon:'moon', colors:['#202b50','#526c92','#e4e6ff'], entries:`Quiet Moon|A little stillness may bring the clarity you have been seeking.
The Gentle Tide|You may find relief in allowing some things to unfold at their own pace.
Still Water|Give yourself a moment of calm before making an important decision.
The Sanctuary|A simple daily ritual could become a welcome refuge.
Soft Landing|Make space for rest without needing to earn it through exhaustion.
Moonlit Calm|Some questions become easier to hear when the world grows quieter.
The Pause|A thoughtful break may help you return with renewed perspective.
The Quiet Room|Protect time for the things that restore your energy.
Silver Silence|You need not respond to every distraction that asks for your attention.
A Gentle Evening|An unhurried moment could become a cherished part of your routine.
The Still Point|Calm may grow when you focus on what is within your control.
The Floating Leaf|Let a minor frustration pass without giving it your whole day.
The Resting Star|A balanced pace may help you enjoy the journey more fully.
Quiet Waters|An honest boundary may create more room for peace.
The Moon Garden|Gentle routines could make busy days feel more manageable.
The Calm Shore|You may benefit from letting go of an unnecessary obligation.
The Soft Breeze|Small acts of self-kindness can make a demanding season easier.
The Evening Glow|Take time to notice a good day while it is happening.
The Silver Path|Choose the response that leaves you feeling grounded and clear.
The Unhurried Heart|Not every meaningful goal needs to be reached quickly.
The Quiet Harbor|A trusted person may provide a welcome space to talk things through.
The Peaceful Hour|Protect a small pocket of time that belongs entirely to you.
The Gentle Light|A calmer rhythm could help you see possibilities you were too busy to notice.
The Sleeping Moon|A regular wind-down ritual may bring a sense of steadiness to your evenings.
The Still Horizon|Your year may feel richer when you make space for moments of quiet.` },
    { name:'Creativity', icon:'star', colors:['#34204b','#754ca0','#fbd7f4'], entries:`The Muse|An idea may arrive when you give yourself permission to play.
Stardust|Your imagination could connect two things in an unexpectedly beautiful way.
The Maker|Create something for the joy of making it, not only for the result.
Wild Idea|Give an unusual idea a small experiment before judging it.
The Bright Sketch|An unfinished project may become exciting again with a new approach.
The Inventor|Your curiosity may lead to a practical and imaginative solution.
The Color Wheel|Try a different medium, style, or way of expressing yourself.
The Dream Studio|Make a little room for a creative habit you can truly enjoy.
The Star Maker|Your distinctive perspective is worth exploring and sharing.
The Hidden Pattern|An unexpected connection could inspire your next project.
The Paper Lantern|A simple creation may brighten someone else's day.
The Playful Mind|Let yourself make an imperfect first version and see where it leads.
The New Palette|Fresh influences may help you discover a style that feels like yours.
The Imagined World|A daydream could become the starting point of something tangible.
The Creative Key|Set aside judgment long enough to explore a new possibility.
The Storyteller|A personal experience may become a story worth telling.
The Sketchbook|Capture small ideas before they slip away; one may be worth developing.
The Starburst|A burst of inspiration could bring renewed energy to familiar work.
The Mosaic|Different interests may fit together into a surprisingly coherent project.
The Dreamer|Give an imaginative goal a practical first step.
The Original|You may discover freedom in creating without comparison.
The Bright Ink|A new way of expressing yourself could help you feel more understood.
The Magic Workshop|Experimentation may teach you something a perfect plan could not.
The Curious Spark|Follow a creative question simply because it interests you.
The Masterpiece Seed|A small project started for fun may become something you treasure.` },
    { name:'Wisdom', icon:'book', colors:['#282b42','#6b607d','#e9d3a8'], entries:`The Sage|A lesson from the past may offer useful guidance for a present decision.
Open Book|A question you ask this year could open an unexpected world of learning.
The Wise Lantern|Look for clarity rather than the comfort of an easy answer.
The Scholar|A new source of knowledge may reshape how you see a familiar subject.
The Patient Mind|Take time to understand an issue before deciding what it means.
The Hidden Chapter|A detail you once missed may become important in a new context.
The Clear Lens|Examining an assumption could reveal a more helpful perspective.
The Mentor|A conversation with someone experienced may provide timely insight.
The Library|A book or thoughtful idea could stay with you throughout the year.
The Question|Curiosity may be more valuable than having an immediate answer.
The Quiet Teacher|An ordinary experience may offer an extraordinary lesson.
The Wise Choice|Choose the path that makes sense for your values and circumstances.
The Ancient Star|Some enduring principles may become newly relevant to your life.
The Study|Small, regular learning sessions could build an impressive understanding.
The Inner Library|Reflect on what you already know before seeking another opinion.
The Key of Insight|A fresh interpretation may help resolve a familiar problem.
The Thoughtful Path|A measured response may be more powerful than a quick reaction.
The Open Mind|Consider a perspective that challenges your own without abandoning your judgment.
The Written Word|Writing down your thoughts may reveal a pattern you did not see before.
The Compass of Wisdom|Distinguish between what you know, what you suspect, and what you hope.
The Clarity Star|A difficult choice may become simpler when you identify what matters most.
The Honest Question|Asking for clarification could prevent an unnecessary misunderstanding.
The Apprentice|Let yourself learn from mistakes without making them your identity.
The Insight|A useful answer may emerge from a question you have not yet considered.
The Wise Horizon|The knowledge you seek may help you make kinder and more thoughtful choices.` },
    { name:'Balance', icon:'balance', colors:['#263c42','#5d8f8e','#f4d6a0'], entries:`The Equilibrium|A sustainable rhythm may help you make progress without losing yourself.
The Middle Way|A balanced choice could bring more satisfaction than an all-or-nothing plan.
The Gentle Scale|Give both your responsibilities and your personal needs a fair share of attention.
Two Rivers|Different priorities may coexist when you give each its own space.
The Steady Hand|A thoughtful routine could make a hectic season easier to navigate.
The Harmonious Day|A small adjustment to your schedule may bring a welcome sense of order.
The Balanced Stone|You may find strength in choosing enough rather than always choosing more.
The Even Tide|A change of pace could help you sustain what matters.
The Center|Return to your values when competing expectations pull you in different directions.
The Golden Mean|Moderation may make a meaningful goal more enjoyable and achievable.
The Two Paths|You can honor ambition while making room for rest and connection.
The Level Ground|A realistic plan may relieve pressure without sacrificing progress.
The Quiet Scale|Review what receives your attention and what deserves more of it.
The Balanced Flame|Let enthusiasm grow at a pace that leaves room for other needs.
The Harmonizer|A respectful compromise may turn a difficult situation into a workable one.
The Time Balance|Make time for the things you want to remember, not only the things you must finish.
The Calm Center|A few clear priorities may simplify a crowded season.
The Balanced Bridge|Try an approach that meets your needs while respecting those of others.
The Steady Rhythm|Consistency may serve you better than alternating between extremes.
The Fair Measure|Judge your progress against your own circumstances, not someone else's pace.
The Quiet Axis|A small boundary may help bring your day back into balance.
The Twin Stars|Give your dreams and practical responsibilities room to shine.
The Gentle Adjustment|You may not need a complete change; one thoughtful adjustment could help.
The Harmonious Path|A simpler arrangement may make more room for meaningful experiences.
The Centered Heart|Choose a life rhythm that feels sustainable as well as rewarding.` },
    { name:'Resilience', icon:'mountain', colors:['#222d48','#60758c','#e5c7ac'], entries:`The Mountain|A challenge may remind you of the strength you have built over time.
Stone Heart|Stay firm in your values while remaining flexible in your approach.
The Summit|A goal may feel more attainable when divided into manageable steps.
After the Storm|An unsettled period can be followed by a welcome sense of direction.
The Steady Peak|Your progress may become visible through many small, persistent efforts.
The Granite Path|A setback need not erase the skills and experience you have gained.
The Climber|Recognize the courage in trying again with a wiser plan.
The Shelter|Accepting support may help you face a difficult season with greater steadiness.
The Strong Roots|Remember the people and practices that help you remain grounded.
The Unbroken Thread|Your story contains more than the obstacles you have encountered.
The Ridge|A challenging task may teach you how to approach the next one more effectively.
The Weathered Stone|Experience may give you a quiet confidence when circumstances change.
The Alpine Light|Even a brief improvement deserves recognition on a demanding path.
The Returning Dawn|A difficult day does not define the possibilities of the year ahead.
The Sturdy Bridge|Build a practical support system before the next busy season arrives.
The Snow Peak|Let the larger goal inspire you without rushing the next step.
The Rest Stop|A restorative break can be part of persistence, not its opposite.
The Solid Ground|Focus on the actions you can take rather than the uncertainties you cannot control.
The Rocky Trail|An imperfect route can still lead somewhere meaningful.
The Strong Horizon|You may discover new ways to adapt without abandoning what matters.
The Cedar|Flexibility can be a source of strength in changing conditions.
The Summit Star|Celebrate the effort behind your progress, especially when it has been difficult.
The Stone Lantern|A familiar source of comfort may help you navigate an unfamiliar challenge.
The Mountain Pass|A new strategy could make an obstacle feel less overwhelming.
The Enduring Light|This year may remind you that persistence and self-kindness can coexist.` },
    { name:'Intuition', icon:'eye', colors:['#27213e','#5d508e','#e2d0ff'], entries:`The Inner Eye|Give your quiet observations attention, then test them against the facts.
The Moon Mirror|Reflect on what a recurring feeling may be trying to tell you.
Hidden Insight|An overlooked detail could help you understand a situation differently.
The Inner Compass|Your values may offer direction when competing choices seem equally attractive.
The Veil|Not everything needs an immediate interpretation. Let more information arrive.
The Quiet Signal|Notice which activities leave you energized and which leave you drained.
The Reflecting Pool|Time spent reflecting may help you recognize a pattern in your choices.
The Listening Star|A quiet moment could make an important personal preference clearer.
The Unseen Thread|Consider whether a familiar habit still serves the person you are becoming.
The Inner Lantern|Your own thoughtful judgment deserves a place beside the advice of others.
The Dream Mirror|A dream or daydream may offer a creative prompt for reflection.
The Soft Signal|Pay attention to a persistent question rather than dismissing it too quickly.
The Observer|Noticing your reactions may help you make more deliberate choices.
The Clear Mirror|An honest conversation with yourself could reveal a useful next step.
The Quiet Knowing|Combine your instincts with evidence when a decision matters.
The Hidden Door|A subtle clue may inspire you to explore an option you had not considered.
The Silver Eye|Allow yourself time to understand a feeling before acting on it.
The Inner Map|A reflective habit may help you identify what you want more clearly.
The Night Lantern|Uncertainty can be a reason to gather information, not a reason to stop exploring.
The Unspoken Question|A concern you have not voiced may deserve a thoughtful conversation.
The Still Mirror|Notice the difference between a calm preference and an urgent impulse.
The Intuitive Path|A decision aligned with your values may feel more satisfying over time.
The Insight Moon|An unexpected realization could simplify a complicated personal question.
The Hidden Star|A talent you take for granted may deserve more attention.
The Inner Horizon|Knowing yourself a little better may be one of this year's quiet rewards.` },
    { name:'Joy', icon:'sun', colors:['#6b3040','#e08b4e','#fff0b0'], entries:`The Sunbeam|An ordinary day may surprise you with an extraordinary little joy.
The Golden Smile|Make room for the people and activities that bring out your laughter.
The Bright Side|A small positive moment can be worth celebrating on its own.
The Festival|A joyful gathering may become one of your favorite memories.
The Sunflower|Turn toward the experiences that help you feel alive.
The Playful Hour|Give yourself permission to have fun without a productive purpose.
The Laughing Star|A shared joke or silly moment could brighten a demanding day.
The Warm Sun|An unexpected kindness may remind you of the good around you.
The Celebration|Celebrate a small achievement before moving on to the next goal.
The Bright Morning|Start a day with something you genuinely look forward to.
The Joyful Path|A hobby you love could bring fresh energy to your routine.
The Golden Melody|Music, movement, or art may lift your spirits in a welcome way.
The Happy Coincidence|Leave room for spontaneous moments of delight.
The Sweet Hour|A simple treat or familiar pleasure may become a small ritual of joy.
The Sunshine Door|Say yes to a wholesome experience that sounds genuinely fun.
The Sparkling Day|Try noticing three good details you might normally overlook.
The Lighthearted Heart|A little humor may help you approach a challenge with perspective.
The Bright Garden|Grow a collection of ordinary moments you are glad to remember.
The Rainbow Hour|A change in routine could bring unexpected happiness.
The Dancing Sun|Make time for movement or play that feels good to you.
The Friendly Sun|Someone's warmth may remind you how meaningful a small gesture can be.
The Golden Picnic|Simple time outdoors or with friends may feel especially rewarding.
The Cheerful Star|Share good news with someone who will celebrate it with you.
The Bright Gift|Give yourself a little experience purely because it brings you joy.
The Sunlit Memory|Your year may be remembered for joyful details rather than grand occasions.` },
    { name:'Transformation', icon:'butterfly', colors:['#382447','#80589a','#ffd0c4'], entries:`The Butterfly|A change you once resisted may become an opening for growth.
The Chrysalis|A quiet period of preparation may precede a meaningful new phase.
The Unfolding|Let change happen at a pace that allows you to remain grounded.
The New Wings|A skill you have developed may help you take on a different role.
The Metamorphosis|You may find yourself outgrowing an expectation that once defined you.
The Phoenix Seed|A fresh attempt could bring new meaning to an old ambition.
The Shedding|Releasing an unhelpful habit may create room for something better.
The Turning Leaf|A shift in perspective may change how you experience a familiar situation.
The Wings of Change|Allow a new interest to reshape your plans when it feels right.
The Bright Cocoon|Use a quieter season to prepare for the possibilities ahead.
The Changing Sky|An unexpected change may offer a chance to reconsider your priorities.
The New Shape|You can adapt your plans without losing the values behind them.
The Renewal Star|A personal change may become easier with patience and support.
The Second Spring|A dream you set aside may return in a form that suits you better.
The Emerging Light|A new understanding could help you move beyond an old limitation.
The Wingbeat|A series of small changes may create a noticeable transformation.
The Fresh Form|Try approaching a familiar problem as the person you are today.
The Color Shift|New experiences may broaden the way you see yourself.
The Opening Wings|A meaningful change can begin with a manageable experiment.
The Turning Season|Accept that growth sometimes changes what you want.
The Bright Change|A positive adjustment may feel unfamiliar before it feels natural.
The New Flight|A new role or responsibility may reveal strengths you have not used before.
The Gentle Release|Let go of an expectation that no longer reflects your needs.
The Becoming|The person you are becoming may surprise you in a good way.
The Open Cocoon|You may finish the year with a clearer sense of what belongs in your next chapter.` },
    { name:'Focus', icon:'target', colors:['#202e43','#356a7d','#a6e4de'], entries:`The Arrow|One clear priority may turn scattered effort into meaningful progress.
The North Point|Choose the goal that deserves your attention before adding another.
The Clear Target|Define what success means to you in practical terms.
The Focused Flame|A brief period of undistracted effort could be surprisingly productive.
The Sharpened Lens|Remove one unnecessary complication from a project you care about.
The Bullseye|A realistic milestone may make a big ambition feel more achievable.
The Straight Path|A clear next action may be more useful than an elaborate plan.
The Dedicated Hour|Protect a small amount of regular time for your most important work.
The True Aim|Revisit your reasons for pursuing a goal before committing more energy.
The Point of Light|A simpler system may help you stay consistent.
The Single Star|Give one meaningful task your full attention today.
The Steady Arrow|Repeated effort in a clear direction may bring noticeable results.
The Clear Desk|An organized workspace or routine could reduce unnecessary friction.
The Narrow Beam|Set aside distractions that do not serve your present priorities.
The Intentional Day|Plan a little time for important work before the day fills up.
The Goalkeeper|Review your progress gently and adjust when circumstances change.
The Quiet Aim|Focusing on what you can do today may ease the pressure of distant goals.
The True Line|A defined boundary could help protect your attention.
The Focus Star|A purposeful routine may leave more room for rest and enjoyment.
The Clear Way|Break an intimidating project into its smallest useful steps.
The Compass Point|When new opportunities appear, compare them with your most meaningful goal.
The Mark|A measurable improvement may encourage you to keep going.
The Intent|Choose tasks that move you closer to what matters rather than merely keeping you busy.
The Laser Light|You may accomplish more by finishing one good thing than starting several.
The Final Arrow|The clarity you create now may make later decisions easier.` },
    { name:'Hope', icon:'rainbow', colors:['#2a3456','#756b9d','#ffd7a3'], entries:`The Rainbow|A new possibility may appear where the outlook once felt uncertain.
The Silver Lining|A small improvement could restore your confidence in the direction ahead.
The Dawn Star|Hold room for good outcomes while preparing thoughtfully for uncertainty.
The Bright Thread|A hopeful idea may give you the energy to take a useful step.
The Lantern Ahead|A distant goal can become less daunting when you see the next small step.
The Promise|A positive change may begin quietly before you fully recognize it.
The Blue Sky|An encouraging moment could remind you that circumstances can change.
The Open Window|A fresh perspective may let in a little more optimism.
The Light Beyond|Give yourself permission to imagine a future worth working toward.
The Morning Star|A new day may bring a chance to try a different approach.
The Tiny Light|Small signs of progress can be meaningful even during a difficult season.
The Bright Tomorrow|Make a practical plan for something you are looking forward to.
The Rainbow Bridge|A supportive connection may help you see possibilities you had overlooked.
The Cloudbreak|A period of uncertainty may gradually become clearer.
The Wish Seed|Turn a hopeful wish into one achievable action.
The Golden Horizon|A promising direction may become visible through patient exploration.
The Open Sky Promise|Leave space for circumstances to improve in ways you cannot predict.
The Lighthouse Star|A steady goal may help you find direction when plans change.
The Hopeful Garden|Nurture the small things that make your future feel inviting.
The First Rainbow|An unexpected positive experience could make you more open to new possibilities.
The Lightkeeper|Stay connected with people and activities that support a constructive outlook.
The Kind Future|Make choices today that your future self may appreciate.
The Star of Hope|A possibility does not need to be certain to be worth exploring thoughtfully.
The Bright Return|Something you enjoy may return to your life at a welcome time.
The Horizon Glow|There may be more than one way toward the future you hope for.` },
    { name:'Patience', icon:'hourglass', colors:['#3a3044','#886e75','#f7d9ad'], entries:`The Hourglass|Some of your most meaningful progress may need time to become visible.
The Slow Bloom|Give a new effort the chance to develop at a sustainable pace.
The Patient Star|A thoughtful decision may benefit from waiting for clearer information.
The Quiet Clock|You do not need to rush a process that is already moving forward.
The Sand of Time|Small efforts repeated over time can create something lasting.
The Waiting Garden|While one opportunity develops, nurture another part of your life.
The Measured Step|A manageable pace may help you enjoy the work as well as the reward.
The Gentle Season|Allow yourself to grow without measuring every day against a deadline.
The Slow River|A steady routine may carry you further than hurried bursts of effort.
The Timekeeper|Protect the time that helps you make thoughtful choices.
The Patient Seed|Progress below the surface can matter even when results are not yet obvious.
The Golden Moment|A little preparation now may help you recognize an opportunity later.
The Long View|Consider what will matter months from now, not only what feels urgent today.
The Slow Spark|An interest may become a passion if you give it time to develop.
The Calm Wait|Uncertainty can be uncomfortable without requiring immediate action.
The Quiet Harvest|A reward may feel sweeter when you remember the care that went into it.
The Timely Door|Be ready for an opportunity without trying to force its arrival.
The Patient Path|A delayed plan may benefit from a little extra thought and preparation.
The Slow Dawn|A change in direction may reveal itself gradually.
The Turning Glass|Make peace with the time a meaningful skill takes to learn.
The Measured Hour|A careful response may prevent unnecessary work later.
The Ripening Fruit|Wait for a promising idea to become practical before committing too much to it.
The Gentle Tick|Regular small steps may prove more valuable than a dramatic push.
The Patient Horizon|A long-term ambition may become easier when you focus on the current stage.
The Gift of Time|Give yourself the same understanding you would offer someone learning something new.` },
    { name:'Gratitude', icon:'lotus', colors:['#30413e','#708c75','#f4d6b0'], entries:`The Lotus|Noticing what is good may bring a deeper appreciation for ordinary days.
The Grateful Heart|A simple expression of thanks could make a meaningful difference.
The Little Blessing|Something familiar may feel newly precious when you give it attention.
The Gift of Today|Make room to enjoy the moments you once looked forward to.
The Thankful Star|A person who supported you may appreciate hearing what it meant.
The Quiet Flower|A modest pleasure may become a beautiful part of your routine.
The Cup of Thanks|Notice the everyday comforts that help sustain you.
The Golden Petal|A small act of kindness may remind you how much people can matter.
The Present Moment|Enjoy one good thing fully before looking for the next.
The Kind Memory|Revisiting a happy memory may inspire you to create another.
The Gratitude Garden|A regular reflection on good moments could help you notice more of them.
The Warm Cup|An ordinary conversation or shared meal may become a cherished experience.
The Thankful Path|Recognize the efforts of people who make your life easier.
The Gift Within|Give yourself credit for a skill or strength you have developed.
The Lotus Light|Appreciate what is here without giving up on what you hope to improve.
The Small Treasure|A simple pleasure may provide an unexpected sense of richness.
The Gentle Thank You|A heartfelt message could strengthen a connection you value.
The Petal of Joy|A quiet detail may become the most memorable part of your day.
The Present Gift|Make time to enjoy something you already have instead of seeking something new.
The Grateful Dawn|Begin a day by noticing something that supports you.
The Lotus Garden|A growing appreciation for ordinary experiences may bring greater satisfaction.
The Kindest Detail|Someone's thoughtful action may deserve a moment of recognition.
The Warm Memory|A small shared experience could become a story you treasure.
The Thankful Horizon|Remember the progress and support that helped bring you to this point.
The Full Heart|The year's richest moments may be the ones you take time to appreciate.` },
    { name:'Opportunity', icon:'key', colors:['#24314d','#8e704b','#ffe0a1'], entries:`The Golden Door|A new possibility may become clearer when you prepare to pursue it.
The Key|A useful conversation could unlock an option you had not considered.
The Open Gate|An invitation may lead somewhere worthwhile if it fits your goals.
The Lucky Window|A small opening may deserve a thoughtful experiment.
The Turning Key|A skill you already possess could become useful in an unexpected setting.
The Timely Chance|Be ready to recognize an opportunity without feeling rushed to accept it.
The Doorway Star|A new responsibility could become a rewarding learning experience.
The Hidden Gate|Look beyond the most obvious route when exploring a goal.
The Opportunity Seed|A modest project may introduce you to new possibilities.
The Bright Key|An application, introduction, or question could move an ambition forward.
The Next Door|One closed option may encourage you to discover another.
The Welcome Chance|A chance to collaborate may bring both learning and connection.
The Open Lock|Solving a small problem could reveal a larger opportunity.
The Golden Passage|A well-prepared step may help you make the most of a promising situation.
The New Invitation|Consider an unexpected offer carefully rather than dismissing it automatically.
The First Key|A useful first move may be simpler than you imagine.
The Door of Discovery|Exploring a new subject may open paths you did not know existed.
The Opportunity Lantern|Share your interests and abilities with people who may value them.
The Open Corridor|A different approach could create more choices than the familiar one.
The Practical Chance|Look for opportunities that match your values, time, and resources.
The Keyring|Building several useful skills may give you more flexibility later.
The Bright Opening|A small success could lead to another chance to grow.
The Gate of Possibility|Stay open to new directions without losing sight of your priorities.
The Welcome Door|An opportunity may feel especially rewarding when it lets you be yourself.
The Golden Pathway|A thoughtful choice today may create more options for tomorrow.` },
    { name:'Purpose', icon:'lantern', colors:['#292942','#8a5a55','#f9d6a0'], entries:`The Lantern|A meaningful goal may give your everyday efforts a clearer direction.
The Guiding Light|Choose a purpose that feels personally meaningful rather than merely impressive.
The Inner Beacon|Your values may help you decide where to devote your time.
The Meaningful Way|An ordinary task can feel different when you remember why it matters.
The True Calling|A recurring interest may deserve a deeper exploration.
The Light Bearer|An act of service could bring you an unexpected sense of fulfillment.
The Steady Lantern|A small commitment may become a lasting source of meaning.
The Chosen Path|Give yourself permission to define success on your own terms.
The Guiding Flame|Return to the reason behind a goal when motivation becomes uncertain.
The Purpose Seed|A simple contribution may grow into something you care deeply about.
The Meaningful Hour|Make time for an activity that reflects the person you want to be.
The Beacon Star|A project that helps others may also teach you something valuable.
The Personal Compass|Notice which achievements leave you with a lasting sense of satisfaction.
The True Light|Let your decisions reflect your principles even in small everyday matters.
The Quiet Mission|A meaningful contribution need not be public or dramatic.
The Lantern Path|A clear reason for your effort may help you sustain it over time.
The Heart's Work|Explore a goal that combines your abilities with something you value.
The Chosen Star|You may discover that a long-standing passion still has a place in your life.
The Purpose Door|A new experience may help clarify what you want to contribute.
The Warm Beacon|Encouraging another person may renew your own sense of direction.
The Meaningful Mile|Small progress toward a valued goal can be deeply satisfying.
The True North Light|Choose a direction that you can respect even if the outcome is uncertain.
The Daily Lantern|A tiny recurring action can express a much larger value.
The Purposeful Heart|Let your ambitions include room for connection, care, and enjoyment.
The Guiding Horizon|Your year may feel more meaningful when your choices reflect what you truly value.` }
  ];
  const deck = Object.freeze(themes.flatMap((theme, t) => theme.entries.split('\n').map((line, i) => {
    const [title, message] = line.split('|');
    return Object.freeze({id: t*25+i+1, theme:theme.name, icon:theme.icon, colors:Object.freeze(theme.colors.slice()), title, message, variant:i});
  })));
  if (deck.length !== 500 || new Set(deck.map(x=>x.title)).size !== 500) throw new Error('Deck must contain 500 uniquely titled cards.');
  const normalizeName = value => String(value).normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase();
  const prettyName = value => String(value).normalize('NFKC').trim().replace(/\s+/gu,' ');
  function hash(value) {
    let h = 0xcbf29ce484222325n;
    for (const b of new TextEncoder().encode(value)) { h ^= BigInt(b); h = BigInt.asUintN(64,h*0x100000001b3n); }
    return h;
  }
  function selectCard(first, last, dob, year) {
    const key = JSON.stringify(['fortune-deck-v1', String(year), normalizeName(first), normalizeName(last), dob]);
    return deck[Number(hash(key) % BigInt(deck.length))];
  }
  function isValidDob(dob, today = new Date()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return false;
    const [y,m,d] = dob.split('-').map(Number);
    const parsed = new Date(0); parsed.setUTCFullYear(y,m-1,d);
    return y >= 1 && parsed.getUTCFullYear()===y && parsed.getUTCMonth()===m-1 && parsed.getUTCDate()===d && dob <= localDate(today);
  }
  function localDate(date) {return [String(date.getFullYear()).padStart(4,'0'),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
  const api = {deck, selectCard, normalizeName, prettyName, isValidDob, localDate, hash};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FortuneDeck = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
