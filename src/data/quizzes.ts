// The question banks for the quizzes and Bias blitz. Apart from src/data/games.ts so the arcade and the lesson pages,
// which only list games, don't download every question; the games and their share cards import from here.

/* Culture quiz: every option points at one of the eight styles, and every style appears in exactly four questions, so no style has more chances to win. */
export const CULTURE_QUIZ: { q: string; o: [string, string][] }[] = [
  {
    q: "Your team gets a free Friday afternoon. You would rather…",
    o: [
      ["Try a new tool nobody has used yet", "Learning"],
      ["Plan next month so nothing slips", "Safety"],
      ["Run a friendly contest to see who ships the most", "Results"],
      ["Take everyone out and check in on how they are doing", "Caring"],
    ],
  },
  {
    q: "A new boss arrives. What do you hope they do first?",
    o: [
      ["Set clear goals and make calls fast", "Authority"],
      ["Ask what we care about and why the work matters", "Purpose"],
      ["Write down how things get done here and keep it consistent", "Order"],
      ["Make work fun again", "Enjoyment"],
    ],
  },
  {
    q: "A project fails. The best response is to…",
    o: [
      ["Treat it as data and try something different next week", "Learning"],
      ["Remind everyone why the work matters and go again", "Purpose"],
      ["Add a review step so it cannot happen again", "Safety"],
      ["Make sure nobody feels blamed and the team stays close", "Caring"],
    ],
  },
  {
    q: "Which compliment would you most like to hear?",
    o: [
      ["You always find a way to win", "Results"],
      ["You make this place better for everyone", "Caring"],
      ["You make the hard calls and people follow", "Authority"],
      ["You are reliable. I never worry about your work", "Order"],
    ],
  },
  {
    q: "Pick a workspace.",
    o: [
      ["A quiet office where you make your own calls", "Authority"],
      ["One long table where everyone helps everyone", "Caring"],
      ["A lab full of whiteboards and half-built prototypes", "Learning"],
      ["A place with music, games and good snacks", "Enjoyment"],
    ],
  },
  {
    q: "The mission statement should promise to…",
    o: [
      ["Change the world, even at some cost", "Purpose"],
      ["Keep customers and people safe and secure", "Safety"],
      ["Make us number one in our market", "Results"],
      ["Respect the people and traditions that built us", "Order"],
    ],
  },
  {
    q: "A teammate breaks an unwritten rule. You…",
    o: [
      ["Remind them how we do things here", "Order"],
      ["Ask whether the rule still makes sense", "Learning"],
      ["Laugh it off if no harm was done", "Enjoyment"],
      ["Make the call yourself and move on", "Authority"],
    ],
  },
  {
    q: "A great year is one where…",
    o: [
      ["We hit every target", "Results"],
      ["We stayed true to what we believe", "Purpose"],
      ["There were no surprises and no crises", "Safety"],
      ["We had a blast doing it", "Enjoyment"],
    ],
  },
]

/* Conflict quiz: five responses per scenario, one for each mode. */
export const CONFLICT_QUIZ: { q: string; o: [string, string][] }[] = [
  {
    q: "A coworker takes credit for your idea in a meeting.",
    o: [
      ["Correct the record right there", "Competing"],
      ["Talk after, understand what happened, agree how credit works from now on", "Collaborating"],
      ["Suggest you present it as joint work", "Compromising"],
      ["Let it go. It is not worth the tension", "Avoiding"],
      ["Congratulate them. The idea getting used is what matters", "Accommodating"],
    ],
  },
  {
    q: "Two teammates want the same week off, and someone has to cover.",
    o: [
      ["Decide by who asked first and announce it", "Competing"],
      ["Get them together to find a plan that works for both", "Collaborating"],
      ["Each takes half the week", "Compromising"],
      ["Let them sort it out themselves", "Avoiding"],
      ["Cover the gap yourself", "Accommodating"],
    ],
  },
  {
    q: "Your manager sets a deadline you think is unrealistic.",
    o: [
      ["Push back hard. The date has to move", "Competing"],
      ["Walk through the plan together and redesign scope or timing", "Collaborating"],
      ["Offer most of it by the date and the rest a week later", "Compromising"],
      ["Say nothing and do your best", "Avoiding"],
      ["Agree and work the weekends", "Accommodating"],
    ],
  },
  {
    q: "In a group project, one member keeps missing meetings.",
    o: [
      ["Tell them they are off the deck if they miss another", "Competing"],
      ["Ask what is going on and rework roles so it fits", "Collaborating"],
      ["They can skip meetings but own a bigger written part", "Compromising"],
      ["Work around them quietly", "Avoiding"],
      ["Do their part so the group does not suffer", "Accommodating"],
    ],
  },
  {
    q: "You and a friend disagree about where to eat. Again.",
    o: [
      ["Your pick. You feel strongly about it", "Competing"],
      ["Find a place that gives both of you what you want", "Collaborating"],
      ["Their pick tonight, yours next time", "Compromising"],
      ["Change the subject until someone else decides", "Avoiding"],
      ["Go with theirs", "Accommodating"],
    ],
  },
  {
    q: "A client asks for a change that would hurt your team's work.",
    o: [
      ["Hold the line and explain why it will not happen", "Competing"],
      ["Dig into what they really need and design an option that serves both", "Collaborating"],
      ["Meet them halfway on scope", "Compromising"],
      ["Delay replying and hope it goes away", "Avoiding"],
      ["Give them what they ask for. Keeping them happy comes first", "Accommodating"],
    ],
  },
]

/* Bias blitz: each pitch trips one of the twelve questions from Kahneman, Lovallo and Sibony. */
export const BIAS_ITEMS: [pitch: string, bias: string][] = [
  ["The team proposing the new office is the team that gets the corner offices.", "Self-interest"],
  ["The sales head recommends the bonus plan that pays sales heads the most.", "Self-interest"],
  ["Everyone on the deal team says they just love this company.", "Affect heuristic"],
  ["The founders are so excited about the product that nobody has listed its downsides.", "Affect heuristic"],
  ["The vote was unanimous and nobody raised a single concern.", "Groupthink"],
  ["Nobody wanted to be the one to disagree with the boss.", "Groupthink"],
  ["It worked at my last company, so it will work here.", "Saliency"],
  ["This is just like the launch two years ago that went great.", "Saliency"],
  ["We only really looked at one option.", "Confirmation"],
  ["Every slide supports expanding. None of them tests the case against it.", "Confirmation"],
  ["We went with the numbers that were easiest to pull.", "Availability"],
  ["Last week's angry customer email is driving the whole plan.", "Availability"],
  ["We started from last year's budget and nudged it up a little.", "Anchoring"],
  ["The seller's first price became our starting point.", "Anchoring"],
  ["Their CEO turned around the last company, so this deal will work too.", "Halo effect"],
  ["The team is brilliant at design, so their pricing must be right too.", "Halo effect"],
  ["We have already spent two million on it. We cannot stop now.", "Sunk cost"],
  ["Too much work has gone in to change direction.", "Sunk cost"],
  ["Our base case assumes everything goes to plan.", "Overconfidence"],
  ["Revenue triples in year one, and that is the conservative scenario.", "Overconfidence"],
  ["The worst case is that we grow a little slower.", "Disaster neglect"],
  ["Nobody modeled what happens if our biggest customer leaves.", "Disaster neglect"],
  ["We passed on a strong bet because we might lose a little.", "Loss aversion"],
  ["The plan is so cautious it cannot fail, and cannot win much either.", "Loss aversion"],
]

export const BIAS_NAMES = Array.from(new Set(BIAS_ITEMS.map((b) => b[1])))

/* Leadership style quiz: six situations, each with one option per style, so every style has six chances. */
export const STYLE_QUIZ: { q: string; o: [string, string][] }[] = [
  {
    q: "Sales just fell 30% in a month. Your first move is to…",
    o: [
      ["Give clear orders and expect them followed today", "Coercive"],
      ["Explain where the team must head and let people choose how", "Authoritative"],
      ["Check in on how everyone is coping", "Affiliative"],
      ["Call the team together and ask what they see", "Democratic"],
      ["Take the hardest accounts yourself and show the pace", "Pacesetting"],
      ["Sit with the weakest seller and work on their pitch", "Coaching"],
    ],
  },
  {
    q: "A new hire is struggling. You…",
    o: [
      ["Tell them exactly what to fix by Friday", "Coercive"],
      ["Remind them how their work fits the bigger goal", "Authoritative"],
      ["Make sure they feel welcome and part of the team", "Affiliative"],
      ["Ask the team how to help them settle in", "Democratic"],
      ["Show them how you would do it, and expect the same", "Pacesetting"],
      ["Ask what they want to get better at and plan it together", "Coaching"],
    ],
  },
  {
    q: "Your team has to pick a new tool. You…",
    o: [
      ["Pick it yourself and announce it", "Coercive"],
      ["Set what the tool must achieve and let them choose", "Authoritative"],
      ["Choose the one that causes the least friction", "Affiliative"],
      ["Run a vote after everyone tries them", "Democratic"],
      ["Learn it first, fast, and expect them to keep up", "Pacesetting"],
      ["Let a junior person lead the choice and coach them through it", "Coaching"],
    ],
  },
  {
    q: "Two teammates are feuding. You…",
    o: [
      ["Tell them to stop, now", "Coercive"],
      ["Remind them what the team is here to do", "Authoritative"],
      ["Talk to each one and repair the bond", "Affiliative"],
      ["Get them together to agree a way forward", "Democratic"],
      ["Focus on the work and expect them to rise above it", "Pacesetting"],
      ["Help each see what they could do differently", "Coaching"],
    ],
  },
  {
    q: "A big deadline is a week away. You…",
    o: [
      ["Assign every task and check them daily", "Coercive"],
      ["Paint the finish line and why it matters", "Authoritative"],
      ["Keep spirits up and protect people from burnout", "Affiliative"],
      ["Ask the team how to split the work", "Democratic"],
      ["Work late yourself and set the standard", "Pacesetting"],
      ["Give someone a stretch task and back them", "Coaching"],
    ],
  },
  {
    q: "Which would you most like people to say about you?",
    o: [
      ["“In a crisis, you take control.”", "Coercive"],
      ["“You always know where we are going.”", "Authoritative"],
      ["“You look after people.”", "Affiliative"],
      ["“You listen to everyone.”", "Democratic"],
      ["“Your standards are the highest here.”", "Pacesetting"],
      ["“You made me better at my job.”", "Coaching"],
    ],
  },
]

/* Power quiz: where people's cooperation with you comes from. Six situations, one option per base. */
export const POWER_QUIZ: { q: string; o: [string, string][] }[] = [
  {
    q: "When a colleague agrees to help you, it is mostly because…",
    o: [
      ["You can do something for them in return", "Reward"],
      ["Saying no to you would cost them", "Coercive"],
      ["It is part of your role to ask", "Legitimate"],
      ["You know the subject better than anyone", "Expert"],
      ["They like you and want to work with you", "Referent"],
      ["You showed them facts that made the case", "Informational"],
    ],
  },
  {
    q: "You need a quick decision from a busy executive. You lean on…",
    o: [
      ["A favor you did them last month", "Reward"],
      ["The fact that delay will hurt their numbers", "Coercive"],
      ["Your title and the process that says it is yours to raise", "Legitimate"],
      ["Your track record on exactly this problem", "Expert"],
      ["The relationship you have built over years", "Referent"],
      ["A one-page summary of the data", "Informational"],
    ],
  },
  {
    q: "A new team member starts listening to you because…",
    o: [
      ["You control the projects they want", "Reward"],
      ["You write their review", "Coercive"],
      ["You are their manager", "Legitimate"],
      ["You clearly know the craft", "Expert"],
      ["They admire how you work", "Referent"],
      ["Your explanations make things click", "Informational"],
    ],
  },
  {
    q: "You want a change adopted across teams. Your strongest card is…",
    o: [
      ["Budget you can offer teams that adopt it", "Reward"],
      ["The audit that will flag teams that do not", "Coercive"],
      ["A mandate from the leadership team", "Legitimate"],
      ["Being the person who designed it", "Expert"],
      ["People across teams who trust you", "Referent"],
      ["Results from the pilot", "Informational"],
    ],
  },
  {
    q: "If you left tomorrow, people would miss…",
    o: [
      ["The opportunities you handed out", "Reward"],
      ["The pressure that kept things moving", "Coercive"],
      ["Someone with the authority to decide", "Legitimate"],
      ["What you knew", "Expert"],
      ["You, as a person", "Referent"],
      ["How you made sense of the facts", "Informational"],
    ],
  },
  {
    q: "In a disagreement, you usually win by…",
    o: [
      ["Offering something to sweeten it", "Reward"],
      ["Making the cost of opposing you clear", "Coercive"],
      ["Pointing out it is your call", "Legitimate"],
      ["Being right on the details", "Expert"],
      ["People wanting to stay on your side", "Referent"],
      ["Bringing evidence nobody can dismiss", "Informational"],
    ],
  },
]

/* Listening quiz: the four goals of the Listening Styles Profile-Revised (Bodie, Worthington and Gearhart, 2013), in our own items. Eight situations, one option per goal. */
export const LISTEN_QUIZ: { q: string; o: [string, string][] }[] = [
  {
    q: "A colleague starts telling you about a rough week. You mostly…",
    o: [
      ["Tune in to how they feel", "Relational"],
      ["Hear the whole story before deciding what you think", "Analytical"],
      ["Wonder how long this will take", "Task-oriented"],
      ["Notice the parts that do not add up", "Critical"],
    ],
  },
  {
    q: "In a long meeting, what frustrates you most?",
    o: [
      ["People talking over someone who is upset", "Relational"],
      ["Decisions made before every view is heard", "Analytical"],
      ["Speakers who ramble without a point", "Task-oriented"],
      ["Claims nobody checks", "Critical"],
    ],
  },
  {
    q: "A friend pitches you a business idea. You first…",
    o: [
      ["Pick up how much it means to them", "Relational"],
      ["Let them finish before you form a view", "Analytical"],
      ["Ask them to get to the numbers", "Task-oriented"],
      ["Spot the weak assumption", "Critical"],
    ],
  },
  {
    q: "What do people most often thank you for?",
    o: [
      ["Making them feel understood", "Relational"],
      ["Being fair to every side", "Analytical"],
      ["Keeping things moving", "Task-oriented"],
      ["Catching a mistake", "Critical"],
    ],
  },
  {
    q: "On a call with a customer who is complaining, you focus on…",
    o: [
      ["Calming them and keeping the relationship", "Relational"],
      ["Understanding their full account", "Analytical"],
      ["Getting to a fix quickly", "Task-oriented"],
      ["Checking their claims against the record", "Critical"],
    ],
  },
  {
    q: "When someone disagrees with you, you…",
    o: [
      ["Notice what is driving them emotionally", "Relational"],
      ["Hold your view until you have heard them out", "Analytical"],
      ["Want the short version of their point", "Task-oriented"],
      ["Look for the flaw in their argument", "Critical"],
    ],
  },
  {
    q: "You listen to a podcast mainly to…",
    o: [
      ["Feel connected to the people on it", "Relational"],
      ["Take in a complete argument", "Analytical"],
      ["Get useful tips fast", "Task-oriented"],
      ["Judge whether it holds up", "Critical"],
    ],
  },
  {
    q: "After a conversation, you best remember…",
    o: [
      ["How the other person felt", "Relational"],
      ["Each side of what was said", "Analytical"],
      ["What was decided", "Task-oriented"],
      ["What did not make sense", "Critical"],
    ],
  },
]
