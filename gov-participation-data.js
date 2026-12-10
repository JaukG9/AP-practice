// =========================================================================
// AP GOV: TOPICS 5.1-5.13 - CONTENT MODULE
// =========================================================================
// Source of truth: AMSCO United States Government & Politics, AP Edition
// (2022), Unit 5, Chapters 15-20, book pages 491-661 - Topic 5.1 (voting
// rights and models of voting behavior), 5.2 (voter turnout), 5.3 (political
// parties), 5.4 (how and why parties change and adapt), 5.5 (third-party
// politics), 5.6 (interest groups influencing policy making), 5.7 (groups
// influencing policy outcomes), 5.8 (electing a president), 5.9
// (congressional elections), 5.10 (modern campaigns), 5.11 (campaign
// finance), 5.12 (the media) and 5.13 (changing media).
//
// Two exports:
//   govParticipationVocab - every term this mode tests, with the meaning the
//                           AMSCO text gives it, the topic and book page it
//                           appears on, and whether it is one of AMSCO's own
//                           "Key Terms and Names" (keyTerm: true) or a
//                           supporting case, law or idea from the same pages.
//                           Where AMSCO lists the same idea twice (motor-voter
//                           law and the NVRA, Jeffersonians and Democratic-
//                           Republicans), it is one entry.
//                           Update this list first if the source changes.
//   govParticipationBank  - the question bank. Content only: no markup, no
//                           game logic, no HTML.
//
// Question shape:
//   { id, term, area, topic, questionType, difficulty,
//     question, options, answer, explanation }
//     term         - the vocabulary entry under test; "mixed" for items that
//                    compare several concepts or span areas
//     area         - "voting" | "parties" | "groups" | "elections" |
//                    "campaigns" | "media" | "mixed", and drives the Area
//                    filter
//     topic        - the AMSCO topic number the item is drawn from
//     questionType - definition | application | scenario | compare |
//                    document | case | process. The engine spreads types out
//                    so consecutive questions do not feel identical.
//     difficulty   - "easy" | "medium" | "hard"; a session ramps easy -> hard
//     options      - exactly four distinct strings; one equals `answer`
//                    (the engine shuffles them, so stored order is irrelevant;
//                    the stored correct position is still spread evenly
//                    across A-D, and the correct option is not
//                    systematically the longest one)
//
// Ids run ge001 upward and are identity keys, not positions. Never reuse one:
// the "recently seen" list a returning player has stored is keyed by id, so a
// recycled number would hide a brand new question from them.
// =========================================================================

const govParticipationVocab = [
  // --- Voting rights and voting models: Topic 5.1 -------------------------
  { id: "p-electorate", term: "electorate", display: "electorate", area: "voting", topic: "5.1", page: 493, keyTerm: true,
    meaning: "The citizens eligible to vote; over time it expanded to include the working class, African Americans, women, residents of Washington, DC, and young adults." },
  { id: "p-franchise", term: "franchise", display: "franchise", area: "voting", topic: "5.1", page: 493, keyTerm: true,
    meaning: "The right to vote; states extended it to white working-class men earlier than most countries did." },
  { id: "p-suffrage", term: "suffrage", display: "suffrage", area: "voting", topic: "5.1", page: 494, keyTerm: true,
    meaning: "The right to vote, and the qualifications for it, which states long granted unequally through religious tests, property requirements and poll taxes." },
  { id: "p-jackson-suffrage", term: "universal male suffrage", display: "universal white male suffrage", area: "voting", topic: "5.1", page: 494, keyTerm: false,
    meaning: "Andrew Jackson's era ended property requirements for white men, sharply raising turnout; North Carolina was the last state to drop them, in 1856." },
  { id: "p-15th", term: "Fifteenth Amendment", display: "the Fifteenth Amendment (1870)", area: "voting", topic: "5.1", page: 494, keyTerm: true,
    meaning: "Bars denying the vote \"on account of race, color, or previous condition of servitude\"; the first constitutional mandate on state voting requirements." },
  { id: "p-poll-tax", term: "poll tax", display: "poll tax", area: "voting", topic: "5.1", page: 495, keyTerm: true,
    meaning: "A fee required to vote, one of the most effective tools for keeping Black citizens from the polls in the Jim Crow South." },
  { id: "p-literacy", term: "literacy test", display: "literacy test", area: "voting", topic: "5.1", page: 495, keyTerm: true,
    meaning: "A reading or knowledge requirement to register, used to deny African Americans the vote; outlawed by the Voting Rights Act of 1965." },
  { id: "p-grandfather", term: "grandfather clause", display: "grandfather clause", area: "voting", topic: "5.1", page: 495, keyTerm: true,
    meaning: "Let a registrant qualify if his grandfather could vote, sparing poor and illiterate whites from literacy tests and poll taxes; struck down in Guinn v. United States (1915)." },
  { id: "p-white-primary", term: "white primary", display: "white primary", area: "voting", topic: "5.1", page: 495, keyTerm: true,
    meaning: "Southern Democratic primaries closed to Black voters; struck down as an equal protection violation in Smith v. Allwright (1944)." },
  { id: "p-17th", term: "Seventeenth Amendment", display: "the Seventeenth Amendment (1913)", area: "voting", topic: "5.1", page: 496, keyTerm: true,
    meaning: "Provided for the direct popular election of U.S. senators, who had been chosen by state legislatures." },
  { id: "p-19th", term: "Nineteenth Amendment", display: "the Nineteenth Amendment (1920)", area: "voting", topic: "5.1", page: 494, keyTerm: true,
    meaning: "Bars denying the vote \"on account of sex\"; the culmination of a women's suffrage movement that began in the mid-1800s." },
  { id: "p-23rd", term: "Twenty-third Amendment", display: "the Twenty-third Amendment (1961)", area: "voting", topic: "5.1", page: 499, keyTerm: true,
    meaning: "Gives Washington, DC, presidential electors, but never more than the least populous state; DC still has no voting members of Congress." },
  { id: "p-24th", term: "Twenty-fourth Amendment", display: "the Twenty-fourth Amendment (1964)", area: "voting", topic: "5.1", page: 498, keyTerm: true,
    meaning: "Outlawed poll taxes in federal elections; the Supreme Court later struck down poll taxes in state elections under equal protection." },
  { id: "p-26th", term: "Twenty-sixth Amendment", display: "the Twenty-sixth Amendment (1971)", area: "voting", topic: "5.1", page: 500, keyTerm: true,
    meaning: "Bars denying citizens 18 or older the vote on account of age; ratified quickly after the Court said Congress could set the age only for federal elections." },
  { id: "p-cra64", term: "Civil Rights Act of 1964", display: "the Civil Rights Act of 1964", area: "voting", topic: "5.1", page: 498, keyTerm: true,
    meaning: "Landmark civil rights law that also addressed discrimination in voting; it followed the 1957 act, the first civil rights law since Reconstruction." },
  { id: "p-vra", term: "Voting Rights Act of 1965", display: "the Voting Rights Act of 1965", area: "voting", topic: "5.1", page: 498, keyTerm: true,
    meaning: "The most effective law for bringing Black citizens into the electorate: it outlawed literacy tests and put low-turnout states with voting tests under federal oversight." },
  { id: "p-preclearance", term: "preclearance", display: "preclearance", area: "voting", topic: "5.1", page: 499, keyTerm: true,
    meaning: "The VRA's Section 5 requirement that covered states get federal approval before changing voting rules, such as moving polling places or redrawing districts." },
  { id: "p-shelby", term: "Shelby County v. Holder", display: "Shelby County v. Holder (2013)", area: "voting", topic: "5.1", page: 499, keyTerm: false,
    meaning: "A 5:4 ruling striking down the VRA's coverage formula as no longer responsive to current conditions, which left preclearance with no states to apply to." },
  { id: "p-rational", term: "rational-choice voting model", display: "rational-choice voting model", area: "voting", topic: "5.1", page: 500, keyTerm: true,
    meaning: "Voting for the candidate or issue that, after conscious evaluation, seems most to benefit the voter or the voter's values." },
  { id: "p-retrospective", term: "retrospective voting model", display: "retrospective voting model", area: "voting", topic: "5.1", page: 501, keyTerm: true,
    meaning: "Looking backward and judging candidates or the party in power by their track record." },
  { id: "p-prospective", term: "prospective voting model", display: "prospective voting model", area: "voting", topic: "5.1", page: 501, keyTerm: true,
    meaning: "Looking ahead and voting on how candidates or ballot measures would affect the voter's future or the government's operation." },
  { id: "p-party-line", term: "party-line voting model", display: "party-line voting model", area: "voting", topic: "5.1", page: 501, keyTerm: true,
    meaning: "Voting for the candidates of the party one identifies with at nearly every opportunity." },
  { id: "p-party-id", term: "party identification", display: "party identification", area: "voting", topic: "5.1", page: 502, keyTerm: true,
    meaning: "Self-identifying as a Democrat or Republican; a better predictor of a person's vote than party registration." },

  // --- Voter turnout: Topic 5.2 ------------------------------------------
  { id: "p-turnout", term: "voter turnout", display: "voter turnout", area: "voting", topic: "5.2", page: 504, keyTerm: true,
    meaning: "The share of a population that actually votes; highest in presidential elections, lower in midterms, lowest in local races." },
  { id: "p-registration", term: "voter registration", display: "voter registration", area: "voting", topic: "5.2", page: 504, keyTerm: true,
    meaning: "Enrollment on the electoral roll, often 30 days before an election, which lets officials verify eligibility and prevent repeat voting." },
  { id: "p-wards", term: "wards", display: "wards", area: "voting", topic: "5.2", page: 505, keyTerm: true,
    meaning: "Subdivisions of counties, cities and towns for election purposes; wards are broken into precincts." },
  { id: "p-precincts", term: "precincts", display: "precincts", area: "voting", topic: "5.2", page: 505, keyTerm: true,
    meaning: "Small areas of about 500 to 1,000 voters who all vote at one assigned polling place." },
  { id: "p-polling-place", term: "polling place", display: "polling place", area: "voting", topic: "5.2", page: 505, keyTerm: true,
    meaning: "The assigned location, often a school or community center, where a precinct's voters cast ballots." },
  { id: "p-nvra", term: "National Voter Registration Act", display: "the National Voter Registration Act (motor-voter law) (1993)", area: "voting", topic: "5.2", page: 505, keyTerm: true,
    meaning: "The motor-voter law: requires states to offer registration at agencies such as motor vehicle bureaus, plus mail-in registration." },
  { id: "p-hava", term: "Help America Vote Act", display: "the Help America Vote Act (2002)", area: "voting", topic: "5.2", page: 506, keyTerm: true,
    meaning: "Response to the disputed 2000 election: national standards, electronic voting systems, accessible polling places and a chance to review a ballot before casting it." },
  { id: "p-australian", term: "Australian ballot", display: "Australian ballot", area: "voting", topic: "5.2", page: 507, keyTerm: true,
    meaning: "A ballot printed at public expense that lists all qualifying candidates, is available only at the polls and is marked in private." },
  { id: "p-provisional", term: "provisional ballot", display: "provisional ballot", area: "voting", topic: "5.2", page: 508, keyTerm: true,
    meaning: "A ballot set aside until officials verify a voter's registration or eligibility, used when records are incomplete or a voter lacks required ID." },
  { id: "p-absentee", term: "absentee ballot", display: "absentee ballot", area: "voting", topic: "5.2", page: 508, keyTerm: true,
    meaning: "A ballot completed and mailed by a voter who cannot get to the polls; many states now allow no-excuse absentee and early voting." },
  { id: "p-voter-id", term: "voter ID laws", display: "voter ID laws", area: "voting", topic: "5.2", page: 509, keyTerm: false,
    meaning: "Laws in 35 states requiring identification at the polls; backers cite fraud prevention, critics say they burden groups less likely to have ID." },
  { id: "p-vap", term: "voting-age population", display: "voting-age population", area: "voting", topic: "5.2", page: 510, keyTerm: true,
    meaning: "Everyone 18 or older, including those not legally eligible to vote, such as noncitizens." },
  { id: "p-vep", term: "voting-eligible population", display: "voting-eligible population", area: "voting", topic: "5.2", page: 510, keyTerm: true,
    meaning: "Citizens who could legally vote if they wished; turnout measured against it is higher than against the voting-age population." },
  { id: "p-midterm", term: "midterm elections", display: "midterm elections", area: "voting", topic: "5.2", page: 510, keyTerm: true,
    meaning: "Federal elections midway through a president's term, with lower turnout than presidential years; the president's party usually loses seats." },
  { id: "p-apathy", term: "voter apathy", display: "voter apathy", area: "voting", topic: "5.2", page: 510, keyTerm: true,
    meaning: "A lack of concern for an election's outcome that keeps eligible citizens home." },
  { id: "p-efficacy", term: "political efficacy", display: "political efficacy", area: "voting", topic: "5.2", page: 510, keyTerm: true,
    meaning: "A citizen's sense that his or her vote and participation make a difference." },
  { id: "p-blocs", term: "voting blocs", display: "voting blocs", area: "voting", topic: "5.2", page: 511, keyTerm: true,
    meaning: "Groups, defined by traits such as age, race, religion or occupation, that tend to vote in noticeable patterns." },
  { id: "p-gender-gap", term: "gender gap", display: "gender gap", area: "voting", topic: "5.2", page: 511, keyTerm: true,
    meaning: "The difference in political views and votes between men and women; women have leaned Democratic, men Republican." },

  // --- Political parties: Topics 5.3-5.5 ----------------------------------
  { id: "p-linkage", term: "linkage institutions", display: "linkage institutions", area: "parties", topic: "5.3", page: 524, keyTerm: true,
    meaning: "Channels that connect people with government - political parties, interest groups, elections and the media." },
  { id: "p-dem-party", term: "Democratic Party", display: "the Democratic Party", area: "parties", topic: "5.3", page: 526, keyTerm: true,
    meaning: "Formed around Andrew Jackson; once the states' rights party of the South, today it favors more government services, minority rights and environmental protection." },
  { id: "p-gop", term: "Republican Party", display: "the Republican Party (Grand Old Party, GOP)", area: "parties", topic: "5.3", page: 526, keyTerm: true,
    meaning: "Founded in 1854 by former Whigs, abolitionists and northern Democrats; today it favors a strong defense, less spending and limited business regulation." },
  { id: "p-robocalls", term: "robocalls", display: "robocalls", area: "parties", topic: "5.3", page: 525, keyTerm: true,
    meaning: "Prerecorded phone messages delivered automatically to large numbers of people to urge votes for or against candidates." },
  { id: "p-platform", term: "platform", display: "platform", area: "parties", topic: "5.3", page: 526, keyTerm: true,
    meaning: "A party's written list of beliefs and political goals, drafted by a committee and adopted at the national convention." },
  { id: "p-convention", term: "national convention", display: "national convention", area: "parties", topic: "5.3", page: 526, keyTerm: true,
    meaning: "The gathering where a party adopts its platform and formally nominates its presidential candidate." },
  { id: "p-social-media", term: "social media", display: "social media", area: "parties", topic: "5.3", page: 529, keyTerm: true,
    meaning: "Platforms such as Facebook and Twitter that let parties spread a message, build a brand and mine data to target voters and donors." },
  { id: "p-war-chest", term: "war chest", display: "war chest", area: "parties", topic: "5.3", page: 528, keyTerm: true,
    meaning: "The funds a candidate has amassed to pay for a campaign; its size can help decide the outcome." },
  { id: "p-dnc", term: "Democratic National Committee", display: "the Democratic National Committee (DNC)", area: "parties", topic: "5.3", page: 529, keyTerm: true,
    meaning: "The Democrats' national organization, which runs the party machinery, drafts the platform and manages recruitment and mobilization." },
  { id: "p-rnc", term: "Republican National Committee", display: "the Republican National Committee (RNC)", area: "parties", topic: "5.3", page: 529, keyTerm: true,
    meaning: "The Republicans' national organization, with a staff that drafts the platform, recruits candidates and coordinates with congressional leaders." },
  { id: "p-chair", term: "national chairperson", display: "national chairperson", area: "parties", topic: "5.3", page: 530, keyTerm: true,
    meaning: "The party's chief strategist and spokesperson, who runs the party machinery while the president or a congressional leader is its public face." },
  { id: "p-hill-committees", term: "Congressional Campaign Committees", display: "Congressional Campaign Committees (Hill Committees)", area: "parties", topic: "5.3", page: 530, keyTerm: false,
    meaning: "The four party committees in Congress, such as the DCCC and NRSC, that recruit candidates and work to win House and Senate seats." },
  { id: "p-candidate-centered", term: "candidate-centered campaigns", display: "candidate-centered campaigns", area: "parties", topic: "5.4", page: 533, keyTerm: false,
    meaning: "Campaigns built around a candidate's personality rather than party, made possible by television and social media; they weaken party leaders." },
  { id: "p-mcgovern-fraser", term: "McGovern-Fraser Commission", display: "the McGovern-Fraser Commission", area: "parties", topic: "5.4", page: 534, keyTerm: true,
    meaning: "Democratic commission created after the 1968 convention that rewrote nominating rules to ensure representation for minorities, women and young voters." },
  { id: "p-superdelegates", term: "superdelegates", display: "superdelegates", area: "parties", topic: "5.4", page: 534, keyTerm: true,
    meaning: "Democratic party leaders and elected officials who attend the convention as delegates not bound by any state's primary vote." },
  { id: "p-realignment", term: "party realignment", display: "party realignment", area: "parties", topic: "5.4", page: 535, keyTerm: true,
    meaning: "A lasting change in underlying electoral forces as large blocs shift party loyalty or a party collapses and a new one emerges." },
  { id: "p-critical", term: "critical elections", display: "critical elections", area: "parties", topic: "5.4", page: 535, keyTerm: true,
    meaning: "Elections that reveal sharp, lasting changes in voters' party loyalties, marking a realignment." },
  { id: "p-dem-rep", term: "Democratic-Republicans", display: "Democratic-Republicans (Jeffersonians)", area: "parties", topic: "5.4", page: 535, keyTerm: true,
    meaning: "Thomas Jefferson's party, emphasizing states' rights over a strong Union; it dominated after 1800 as the Federalists faded." },
  { id: "p-jacksonian", term: "Jacksonian Democracy", display: "Jacksonian Democracy", area: "parties", topic: "5.4", page: 536, keyTerm: true,
    meaning: "The shift toward participation by the common man under Andrew Jackson, as property qualifications fell and the Democratic Party organized." },
  { id: "p-whig", term: "Whig Party", display: "the Whig Party", area: "parties", topic: "5.4", page: 536, keyTerm: true,
    meaning: "Jackson's opponents, who wanted a strong central government, internal improvements and a national bank; the party broke apart over slavery." },
  { id: "p-new-deal-coalition", term: "New Deal Coalition", display: "the New Deal Coalition", area: "parties", topic: "5.4", page: 537, keyTerm: true,
    meaning: "FDR's coalition of labor, blue-collar workers, minorities, farmers, white southerners, the poor, immigrants and intellectuals; it began breaking up by 1968." },
  { id: "p-divided", term: "divided government", display: "divided government", area: "parties", topic: "5.4", page: 538, keyTerm: true,
    meaning: "One party controls Congress (or a chamber) while the other holds the White House; common since 1968." },
  { id: "p-dealignment", term: "party dealignment", display: "party dealignment", area: "parties", topic: "5.4", page: 538, keyTerm: true,
    meaning: "A drift away from both parties, seen in more independents, ticket splitting and falling turnout after Vietnam and Watergate." },
  { id: "p-data", term: "voter data and psychographics", display: "voter data and psychographics", area: "parties", topic: "5.4", page: 541, keyTerm: false,
    meaning: "Data-management technology and psychographic profiles (personality, values, lifestyle) that let parties target messages; misused in the Cambridge Analytica case." },
  { id: "p-two-party", term: "two-party system", display: "two-party system", area: "parties", topic: "5.5", page: 543, keyTerm: true,
    meaning: "The long dominance of two major parties in American politics, reinforced by structural barriers to minor parties." },
  { id: "p-third", term: "third parties", display: "third parties (minor parties)", area: "parties", topic: "5.5", page: 543, keyTerm: true,
    meaning: "Parties outside the two majors; none has won the presidency since 1860, but several have shaped the major parties' agendas." },
  { id: "p-ideological-parties", term: "ideological parties", display: "ideological parties", area: "parties", topic: "5.5", page: 544, keyTerm: true,
    meaning: "Minor parties with a consistent ideology across many issues, such as the Socialists and Libertarians." },
  { id: "p-splinter", term: "splinter parties", display: "splinter parties", area: "parties", topic: "5.5", page: 544, keyTerm: true,
    meaning: "Parties formed when a faction breaks off from a major party, such as Roosevelt's Bull Moose Party (1912) and Wallace's American Independent Party (1968)." },
  { id: "p-econ-protest", term: "economic-protest parties", display: "economic-protest parties", area: "parties", topic: "5.5", page: 544, keyTerm: true,
    meaning: "Parties born of economic hardship, such as the Greenbacks and the Populists, who fought railroads, banks and monopolies." },
  { id: "p-single-issue-parties", term: "single-issue parties", display: "single-issue parties", area: "parties", topic: "5.5", page: 544, keyTerm: true,
    meaning: "Minor parties built around one cause, such as the Prohibition Party." },
  { id: "p-spoiler", term: "spoiler effect", display: "third parties as spoilers", area: "parties", topic: "5.5", page: 545, keyTerm: false,
    meaning: "A minor candidate drawing enough votes from the closest major party to change the outcome, as Nader may have done to Gore in 2000." },
  { id: "p-smd", term: "single-member districts", display: "single-member districts", area: "parties", topic: "5.5", page: 546, keyTerm: true,
    meaning: "Districts where the candidate with a plurality wins the one seat outright, so second and third place earn nothing - unlike proportional representation." },
  { id: "p-ballot-access", term: "ballot access", display: "ballot access", area: "parties", topic: "5.5", page: 547, keyTerm: true,
    meaning: "State rules, usually fees and thousands of signatures, for getting on the ballot; easy for major parties with networks, hard for minor ones." },
  { id: "p-incorporation", term: "incorporation of third-party agendas", display: "incorporation of third-party agendas", area: "parties", topic: "5.5", page: 547, keyTerm: false,
    meaning: "Major parties adopting minor parties' popular ideas, which wins their voters, discourages the minor party, and can produce reform." },
  { id: "p-wta", term: "winner-take-all voting", display: "winner-take-all voting", area: "parties", topic: "5.5", page: 548, keyTerm: true,
    meaning: "Awarding all of a state's electoral votes to the plurality winner (all states but Maine and Nebraska), which shuts out minor parties." },
  { id: "p-swing", term: "swing states", display: "swing states", area: "parties", topic: "5.5", page: 548, keyTerm: true,
    meaning: "Battleground states that could go to either party, where campaigns concentrate their visits and advertising." },

  // --- Interest groups: Topics 5.6-5.7 ------------------------------------
  { id: "p-pluralism", term: "pluralism", display: "pluralism", area: "groups", topic: "5.6", page: 555, keyTerm: true,
    meaning: "Many groups competing to influence policy, which spreads political power beyond the elite and sometimes yields consensus." },
  { id: "p-access", term: "access points", display: "multiple access points", area: "groups", topic: "5.6", page: 556, keyTerm: false,
    meaning: "Federalism and separated powers create many places - national, state and local, in all three branches - where groups can press their case." },
  { id: "p-lobbying", term: "lobbying", display: "lobbying and lobbyists", area: "groups", topic: "5.6", page: 556, keyTerm: true,
    meaning: "Applying pressure to influence government; lobbyists monitor bills, supply information and draft legislation for allies." },
  { id: "p-hyperpluralism", term: "hyperpluralism", display: "hyperpluralism", area: "groups", topic: "5.6", page: 558, keyTerm: false,
    meaning: "So many groups pulling in opposite directions that compromise becomes hard and gridlock results." },
  { id: "p-free-rider", term: "free-rider problem", display: "free-rider problem", area: "groups", topic: "5.6", page: 558, keyTerm: true,
    meaning: "People who benefit from a group's collective gains without joining or paying, which limits the group's resources." },
  { id: "p-iron", term: "iron triangles", display: "iron triangles", area: "groups", topic: "5.6", page: 558, keyTerm: true,
    meaning: "Lasting, mutually beneficial bonds among an agency, a congressional committee and an interest group." },
  { id: "p-issue-networks", term: "issue networks", display: "issue networks", area: "groups", topic: "5.6", page: 559, keyTerm: true,
    meaning: "Temporary alliances of groups and experts around one issue, which break up once the issue is resolved." },
  { id: "p-direct", term: "direct lobbying", display: "direct lobbying", area: "groups", topic: "5.6", page: 559, keyTerm: true,
    meaning: "Lobbyists meeting legislators and officials themselves - the most common activity for groups that have access." },
  { id: "p-insider", term: "insider strategies", display: "insider strategies", area: "groups", topic: "5.6", page: 561, keyTerm: true,
    meaning: "Quietly persuading decision makers through exclusive access, such as private meetings and drafting bills." },
  { id: "p-outsider", term: "outsider strategies", display: "outsider strategies", area: "groups", topic: "5.6", page: 561, keyTerm: true,
    meaning: "Public efforts to influence policy, such as lawsuits, demonstrations, advertising and get-out-the-vote drives." },
  { id: "p-501c3", term: "501(c)(3)", display: "501(c)(3) organizations", area: "groups", topic: "5.6", page: 562, keyTerm: true,
    meaning: "Tax-exempt nonprofits, such as churches and certain hospitals, whose donors get tax deductions but which may not campaign for candidates." },
  { id: "p-501c4", term: "501(c)(4)", display: "501(c)(4) organizations", area: "groups", topic: "5.6", page: 562, keyTerm: true,
    meaning: "Social welfare nonprofits that may lobby and campaign, as long as politics is not more than half their spending." },
  { id: "p-endorsement", term: "endorsement", display: "endorsement", area: "groups", topic: "5.6", page: 563, keyTerm: true,
    meaning: "A group's public expression of support for a candidate; many groups also publish ratings or scorecards of lawmakers' votes." },
  { id: "p-grassroots", term: "grassroots lobbying", display: "grassroots lobbying", area: "groups", topic: "5.6", page: 563, keyTerm: true,
    meaning: "Informing, persuading and mobilizing large numbers of ordinary people to pressure officials - generally an outsider technique." },
  { id: "p-grasstops", term: "grasstops", display: "grasstops lobbying", area: "groups", topic: "5.6", page: 564, keyTerm: true,
    meaning: "Targeting a few opinion leaders and well-connected constituents rather than the masses; can shade into fake \"Astroturf\" support." },
  { id: "p-trade", term: "trade associations", display: "trade associations", area: "groups", topic: "5.7", page: 567, keyTerm: true,
    meaning: "Interest groups made up of businesses in one industry; their number grew from about 800 in 1914 to more than 90,000." },
  { id: "p-16th", term: "Sixteenth Amendment", display: "the Sixteenth Amendment (1913)", area: "groups", topic: "5.7", page: 568, keyTerm: true,
    meaning: "Let Congress tax incomes, enlarging the treasury and encouraging groups to push for more government services." },
  { id: "p-intergov", term: "intergovernmental lobby", display: "intergovernmental lobby", area: "groups", topic: "5.7", page: 572, keyTerm: true,
    meaning: "Governments lobbying government, such as the National Governors Association and the U.S. Conference of Mayors, seeking federal funds and favorable rules." },
  { id: "p-professional", term: "professional associations", display: "professional associations", area: "groups", topic: "5.7", page: 572, keyTerm: true,
    meaning: "Groups representing white-collar professions, such as the American Medical Association and the American Bar Association." },
  { id: "p-think-tanks", term: "think tanks", display: "think tanks", area: "groups", topic: "5.7", page: 572, keyTerm: true,
    meaning: "Research institutions, often with ideological goals, such as the Heritage Foundation and the American Enterprise Institute." },
  { id: "p-purposive", term: "purposive incentives", display: "purposive incentives", area: "groups", topic: "5.7", page: 573, keyTerm: true,
    meaning: "The philosophical satisfaction of contributing to a worthy cause." },
  { id: "p-solidary", term: "solidary incentives", display: "solidary incentives", area: "groups", topic: "5.7", page: 573, keyTerm: true,
    meaning: "The chance to gather with like-minded people at meetings and events." },
  { id: "p-material", term: "material incentives", display: "material incentives", area: "groups", topic: "5.7", page: 573, keyTerm: true,
    meaning: "Tangible benefits of membership, such as discounts, magazines or free merchandise." },
  { id: "p-upper-class", term: "upper-class bias", display: "upper-class bias", area: "groups", topic: "5.7", page: 573, keyTerm: true,
    meaning: "Interest group members tend to be wealthier and more educated than average, so policy may tilt toward higher classes." },
  { id: "p-public-interest", term: "public interest groups", display: "public interest groups", area: "groups", topic: "5.7", page: 573, keyTerm: true,
    meaning: "Groups seeking to improve life or government for the masses rather than a narrow membership, such as Common Cause and Public Citizen." },
  { id: "p-single-issue-groups", term: "single-issue groups", display: "single-issue groups", area: "groups", topic: "5.7", page: 574, keyTerm: true,
    meaning: "Groups focused on one narrow topic, such as the National Rifle Association." },
  { id: "p-ideological-groups", term: "ideological groups", display: "ideological groups", area: "groups", topic: "5.7", page: 575, keyTerm: true,
    meaning: "Groups formed around a political ideology, such as NOW on the left or the Christian Coalition on the right." },
  { id: "p-party-pressure", term: "interest group pressure on parties", display: "interest group pressure on parties", area: "groups", topic: "5.7", page: 577, keyTerm: false,
    meaning: "Groups can pull a party's positions, as STOP ERA moved Republicans off the Equal Rights Amendment and the Tea Party pulled them right." },
  { id: "p-bundling", term: "bundling", display: "bundling", area: "groups", topic: "5.7", page: 580, keyTerm: true,
    meaning: "Collecting large sums from many donors and delivering them to a candidate; lobbyists must report bundles over $15,000 in six months." },
  { id: "p-hlogaa", term: "Honest Leadership and Open Government Act", display: "the Honest Leadership and Open Government Act (2007)", area: "groups", topic: "5.7", page: 580, keyTerm: false,
    meaning: "Post-Abramoff reform banning lobbyist gifts to members and staff, requiring quarterly reports and bundling disclosure, and adding penalties." },
  { id: "p-revolving", term: "revolving door", display: "revolving door", area: "groups", topic: "5.7", page: 580, keyTerm: true,
    meaning: "Officials leaving government to lobby the institutions and colleagues they just left." },
  { id: "p-harriss", term: "United States v. Harriss", display: "United States v. Harriss (1954)", area: "groups", topic: "5.7", page: 581, keyTerm: false,
    meaning: "Upheld lobbyist registration requirements while affirming that the First Amendment protects anyone's right to lobby." },

  // --- Elections: Topics 5.8-5.9 -----------------------------------------
  { id: "p-invisible", term: "invisible primary", display: "invisible primary", area: "elections", topic: "5.8", page: 588, keyTerm: true,
    meaning: "The pre-election-year competition for money, media attention and poll standing, before any state votes." },
  { id: "p-incumbent", term: "incumbent advantage phenomenon", display: "incumbent and incumbent advantage", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "An officeholder's ability to use the tools of office - recognition, a record, the bully pulpit, donor networks - to win reelection." },
  { id: "p-primary", term: "primary election", display: "primary election", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "An election in which a party's voters choose its nominees; in presidential races voters actually choose convention delegates." },
  { id: "p-closed", term: "closed primary", display: "closed primary", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "A primary open only to voters who declared their party affiliation in advance, usually when registering." },
  { id: "p-open", term: "open primary", display: "open primary", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "A primary in which voters declare a party on election day and receive that party's ballot; used by about half the states." },
  { id: "p-blanket", term: "blanket primary", display: "blanket primary", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "The rarest primary, letting voters pick candidates from different parties for different offices; California later adopted a top-two \"jungle\" primary." },
  { id: "p-split-ticket", term: "split ticket", display: "split ticket", area: "elections", topic: "5.8", page: 589, keyTerm: true,
    meaning: "Voting for candidates of different parties for different offices on the same ballot." },
  { id: "p-caucuses", term: "caucuses", display: "caucuses", area: "elections", topic: "5.8", page: 590, keyTerm: true,
    meaning: "Meetings where party members discuss candidates and vote in public; less convenient, so they draw committed, often more ideological voters." },
  { id: "p-front-loading", term: "front-loading", display: "front-loading", area: "elections", topic: "5.8", page: 590, keyTerm: true,
    meaning: "States moving their primaries and caucuses earlier to gain influence and attention." },
  { id: "p-super-tuesday", term: "Super Tuesday", display: "Super Tuesday", area: "elections", topic: "5.8", page: 591, keyTerm: true,
    meaning: "The day when many states hold primaries at once, often narrowing the field to one front-runner." },
  { id: "p-proportional", term: "proportional system", display: "proportional system", area: "elections", topic: "5.8", page: 591, keyTerm: true,
    meaning: "Awarding convention delegates in proportion to each candidate's share of a state's primary vote." },
  { id: "p-general", term: "general elections", display: "general elections", area: "elections", topic: "5.8", page: 591, keyTerm: true,
    meaning: "The November contests between the parties' nominees, heating up after Labor Day with debates and swing-state campaigning." },
  { id: "p-electoral-college", term: "Electoral College", display: "the Electoral College", area: "elections", topic: "5.8", page: 593, keyTerm: true,
    meaning: "Electors equal to each state's members of Congress, plus three for DC (538 total), who formally choose the president; 270 wins." },
  { id: "p-contingent", term: "contingent election", display: "election by the House", area: "elections", topic: "5.8", page: 593, keyTerm: false,
    meaning: "If no candidate wins an electoral majority, the House picks the president from the top three, one vote per state delegation; the Senate picks the vice president." },
  { id: "p-plurality", term: "plurality", display: "plurality", area: "elections", topic: "5.8", page: 593, keyTerm: true,
    meaning: "The most votes, even if not a majority; a state's plurality winner usually takes all its electors." },
  { id: "p-wta-system", term: "winner-take-all system", display: "winner-take-all system", area: "elections", topic: "5.8", page: 593, keyTerm: true,
    meaning: "Every state but Maine and Nebraska gives all its electors to the statewide plurality winner; those two award some electors by congressional district." },
  { id: "p-coattail", term: "coattail effect", display: "coattail effect", area: "elections", topic: "5.9", page: 598, keyTerm: true,
    meaning: "Down-ballot candidates riding the popularity of their party's presidential candidate to victory." },
  { id: "p-cong-incumbency", term: "congressional incumbency", display: "congressional incumbency advantage", area: "elections", topic: "5.9", page: 597, keyTerm: false,
    meaning: "House incumbents win reelection more than 90 percent of the time, thanks to name recognition, money, PAC support and constituent service." },
  { id: "p-pacs", term: "political action committees", display: "political action committees (PACs)", area: "elections", topic: "5.9", page: 597, keyTerm: true,
    meaning: "Groups that raise and give money to candidates; they give about $12 to incumbents for every $1 to challengers." },
  { id: "p-safe-seats", term: "safe seats", display: "safe seats and gerrymandering", area: "elections", topic: "5.9", page: 598, keyTerm: false,
    meaning: "Gerrymandered one-party districts that dampen general-election competition and shift the real contest to the primary." },

  // --- Campaigns and campaign finance: Topics 5.10-5.11 ------------------
  { id: "p-campaign-org", term: "campaign organization", display: "campaign organization", area: "campaigns", topic: "5.10", page: 606, keyTerm: false,
    meaning: "A candidate's committee and professional consultants - manager, pollster, fundraiser, media and social media experts - plus party and outside groups." },
  { id: "p-527", term: "527 organization", display: "527 organizations", area: "campaigns", topic: "5.10", page: 607, keyTerm: false,
    meaning: "Tax-exempt groups that may raise unlimited money from individuals, corporations and unions to influence policy or elections." },
  { id: "p-strategy", term: "campaign strategy", display: "campaign strategy (biography, issues, attack)", area: "campaigns", topic: "5.10", page: 610, keyTerm: false,
    meaning: "Campaigns typically tell the candidate's biography, debate the issues, then attack - often with opposition research on an opponent's record." },
  { id: "p-debates", term: "campaign debates", display: "campaign debates", area: "campaigns", topic: "5.10", page: 610, keyTerm: false,
    meaning: "Risky, structured events that tend to help underdogs, so incumbents and front-runners often avoid them; Kennedy-Nixon in 1960 showed television's power." },
  { id: "p-free-media", term: "free media", display: "free media coverage", area: "campaigns", topic: "5.10", page: 610, keyTerm: false,
    meaning: "News coverage of a candidate's events, which costs the campaign nothing, unlike paid television advertising." },
  { id: "p-dark-ads", term: "dark ads", display: "dark ads", area: "campaigns", topic: "5.10", page: 611, keyTerm: true,
    meaning: "Anonymously placed social media posts shown only in a targeted audience's feeds, designed to play on emotions such as anger or fear." },
  { id: "p-microtarget", term: "microtargeting", display: "microtargeting", area: "campaigns", topic: "5.10", page: 612, keyTerm: false,
    meaning: "Using data to identify persuadable voters by specific traits and show different personalities different messages." },
  { id: "p-feca", term: "Federal Election Campaign Act", display: "the Federal Election Campaign Act (1971)", area: "campaigns", topic: "5.11", page: 615, keyTerm: true,
    meaning: "Tightened reporting and limited spending; 1974 amendments capped individual ($1,000) and PAC ($5,000) gifts and created the FEC and public funding." },
  { id: "p-fec", term: "Federal Election Commission", display: "the Federal Election Commission (FEC)", area: "campaigns", topic: "5.11", page: 616, keyTerm: true,
    meaning: "Bipartisan commission (equal Democrats and Republicans) that enforces campaign finance law and publishes candidates' donors and spending." },
  { id: "p-buckley", term: "Buckley v. Valeo", display: "Buckley v. Valeo (1976)", area: "campaigns", topic: "5.11", page: 616, keyTerm: false,
    meaning: "Upheld contribution limits but struck down limits on candidates' own money and on overall campaign spending as restrictions on speech." },
  { id: "p-hard-money", term: "hard money", display: "hard money", area: "campaigns", topic: "5.11", page: 616, keyTerm: true,
    meaning: "Donations given directly to a candidate, which are limited, tracked and regulated." },
  { id: "p-soft-money", term: "soft money", display: "soft money", area: "campaigns", topic: "5.11", page: 616, keyTerm: true,
    meaning: "Money given to parties or groups rather than candidates, once unregulated; BCRA banned soft money to national parties." },
  { id: "p-bcra", term: "Bipartisan Campaign Reform Act", display: "the Bipartisan Campaign Reform Act (McCain-Feingold) (2002)", area: "campaigns", topic: "5.11", page: 617, keyTerm: true,
    meaning: "Banned soft money to national parties, raised hard-money limits, restricted pre-election issue ads, and required \"I approve this message.\"" },
  { id: "p-citizens-united", term: "Citizens United v. FEC", display: "Citizens United v. Federal Election Commission (2010)", area: "campaigns", topic: "5.11", page: 617, keyTerm: true,
    meaning: "A 5:4 ruling that corporations and unions may spend unlimited treasury money on independent political ads, since banning it is censorship of speech." },
  { id: "p-mccutcheon", term: "McCutcheon v. FEC", display: "McCutcheon v. FEC (2014)", area: "campaigns", topic: "5.11", page: 618, keyTerm: false,
    meaning: "Struck down the aggregate limit on how much one donor may give to all candidates in a cycle, while keeping per-candidate limits." },
  { id: "p-dark-money", term: "dark money", display: "dark money", area: "campaigns", topic: "5.11", page: 619, keyTerm: true,
    meaning: "Political spending whose original donors are hidden, often routed through nonprofits; it surged after Citizens United." },
  { id: "p-connected", term: "connected PACs", display: "connected PACs", area: "campaigns", topic: "5.11", page: 621, keyTerm: true,
    meaning: "Separate segregated funds of corporations, unions or trade groups, raised only from members and given directly to candidates within strict limits." },
  { id: "p-nonconnected", term: "nonconnected PACs", display: "nonconnected and leadership PACs", area: "campaigns", topic: "5.11", page: 621, keyTerm: false,
    meaning: "PACs with no sponsoring organization that may raise from the public; leadership PACs are a type started by officeholders to help other candidates." },
  { id: "p-super-pacs", term: "Super PACs", display: "Super PACs", area: "campaigns", topic: "5.11", page: 621, keyTerm: true,
    meaning: "Independent-expenditure-only committees that may raise and spend unlimited sums but may not coordinate with candidates." },
  { id: "p-jfc", term: "joint fundraising committees", display: "joint fundraising committees", area: "campaigns", topic: "5.11", page: 622, keyTerm: false,
    meaning: "Combined fundraising by several candidates and committees, which grew after McCutcheon and let parties route large checks back to themselves." },

  // --- The media: Topics 5.12-5.13 ---------------------------------------
  { id: "p-free-press", term: "free press", display: "free press", area: "media", topic: "5.12", page: 629, keyTerm: true,
    meaning: "An uninhibited press that checks government; its American roots trace to John Peter Zenger's 1735 acquittal, later enshrined in the First Amendment." },
  { id: "p-fourth-estate", term: "Fourth Estate", display: "the Fourth Estate", area: "media", topic: "5.12", page: 629, keyTerm: false,
    meaning: "The press, so called because its power to shape opinion and policy rivals that of the three branches." },
  { id: "p-news-bureaus", term: "news bureaus", display: "news bureaus", area: "media", topic: "5.12", page: 630, keyTerm: true,
    meaning: "Offices beyond a news organization's headquarters, such as the Associated Press's early bureaus in Albany and Washington." },
  { id: "p-ap", term: "Associated Press", display: "the Associated Press and wire services", area: "media", topic: "5.12", page: 630, keyTerm: false,
    meaning: "A news cooperative formed in 1848 that used the telegraph to sell stories nationally, which pushed it toward standardized, unbiased reporting." },
  { id: "p-investigative", term: "investigative reporting", display: "investigative reporting", area: "media", topic: "5.12", page: 631, keyTerm: true,
    meaning: "Digging deep to expose corruption, as Progressive Era muckrakers like Ida Tarbell did and Woodward and Bernstein did with Watergate." },
  { id: "p-broadcast", term: "broadcast networks", display: "broadcast networks", area: "media", topic: "5.12", page: 632, keyTerm: true,
    meaning: "Programming sent from one central location to many local stations; in place for radio by the 1930s." },
  { id: "p-affiliates", term: "affiliates", display: "affiliates", area: "media", topic: "5.12", page: 632, keyTerm: true,
    meaning: "The local stations that carry a broadcast network's programming." },
  { id: "p-big-three", term: "Big Three networks", display: "Big Three networks", area: "media", topic: "5.12", page: 632, keyTerm: true,
    meaning: "ABC, CBS and NBC, which set the tone for television journalism; their evening newscasts still draw the largest national news audiences." },
  { id: "p-cnn", term: "Cable News Network", display: "Cable News Network (CNN)", area: "media", topic: "5.12", page: 633, keyTerm: true,
    meaning: "Ted Turner's 1980 network, the first 24-hour news channel, which turned news from a daily cycle into a constant one." },
  { id: "p-horse-race", term: "horse-race journalism", display: "horse-race journalism", area: "media", topic: "5.12", page: 635, keyTerm: true,
    meaning: "Coverage fixated on who is ahead and behind, overemphasizing polls and underreporting candidates' proposals." },
  { id: "p-scorekeeper", term: "scorekeeper", display: "scorekeeper role", area: "media", topic: "5.12", page: 635, keyTerm: true,
    meaning: "The media tracking political winners and losers - in campaigns and in approval ratings and policy fights afterward." },
  { id: "p-gatekeeper", term: "gatekeeper", display: "gatekeeper role", area: "media", topic: "5.12", page: 635, keyTerm: true,
    meaning: "The media deciding what is newsworthy, which shapes which issues the public regards as important." },
  { id: "p-watchdog", term: "watchdog", display: "watchdog role", area: "media", topic: "5.12", page: 636, keyTerm: true,
    meaning: "The media investigating government and industry for corruption, scandal or inefficiency." },
  { id: "p-adversarial", term: "adversarial press", display: "adversarial press", area: "media", topic: "5.12", page: 637, keyTerm: true,
    meaning: "Reporters who continually question officials' motives and effectiveness, an attitude hardened by Vietnam and Watergate." },
  { id: "p-political-reporting", term: "political reporting", display: "political reporting", area: "media", topic: "5.13", page: 638, keyTerm: true,
    meaning: "Objective, \"just-the-facts\" coverage of government, the model for front-page and investigative stories." },
  { id: "p-sound-bites", term: "sound bites", display: "sound bites", area: "media", topic: "5.13", page: 639, keyTerm: true,
    meaning: "Short, vivid excerpts edited from longer remarks; politicians craft them to carry their message." },
  { id: "p-cspan", term: "C-SPAN", display: "C-SPAN", area: "media", topic: "5.13", page: 640, keyTerm: true,
    meaning: "A privately funded, nonprofit cable network that has carried House floor debate since 1979 and Senate debate since 1986." },
  { id: "p-press-branches", term: "press coverage of the branches", display: "press coverage of the president and courts", area: "media", topic: "5.13", page: 640, keyTerm: false,
    meaning: "The president draws daily coverage managed by a press secretary; federal courts generally bar cameras, so trials appear in sketches." },
  { id: "p-analysis", term: "political analysis", display: "political analysis", area: "media", topic: "5.13", page: 641, keyTerm: true,
    meaning: "In-depth explanation of a topic, usually by experts, of the likely causes and effects of policies - without the writer's own opinion." },
  { id: "p-commentary", term: "commentary", display: "commentary", area: "media", topic: "5.13", page: 642, keyTerm: true,
    meaning: "Opinion and interpretation rather than straight news, increasingly blended with news on cable and online." },
  { id: "p-editorials", term: "editorials", display: "editorials", area: "media", topic: "5.13", page: 642, keyTerm: true,
    meaning: "Unsigned opinion articles that state the publication's own official position." },
  { id: "p-op-eds", term: "op-eds", display: "op-eds", area: "media", topic: "5.13", page: 642, keyTerm: true,
    meaning: "Signed opinion columns, often by guest writers, printed opposite the editorial page." },
  { id: "p-narrowcasting", term: "narrowcasting", display: "narrowcasting", area: "media", topic: "5.13", page: 643, keyTerm: true,
    meaning: "Content aimed at a specific, often ideological, audience rather than the mass public." },
  { id: "p-fairness", term: "Fairness Doctrine", display: "the Fairness Doctrine", area: "media", topic: "5.13", page: 643, keyTerm: true,
    meaning: "Former FCC policy requiring broadcasters to present alternative viewpoints; its 1987 repeal opened the way for ideological talk radio." },
  { id: "p-talk-radio", term: "talk radio", display: "talk radio", area: "media", topic: "5.13", page: 644, keyTerm: true,
    meaning: "Syndicated political shows, led by Rush Limbaugh's, that became a common source of political news for Republicans." },
  { id: "p-fcc", term: "Federal Communications Commission", display: "the Federal Communications Commission (FCC)", area: "media", topic: "5.13", page: 644, keyTerm: true,
    meaning: "Created by the 1934 Federal Communications Act to regulate electronic media and ownership; it forced NBC to sell a network, which became ABC." },
  { id: "p-fox", term: "Fox News Channel", display: "Fox News Channel (FNC)", area: "media", topic: "5.13", page: 644, keyTerm: true,
    meaning: "Rupert Murdoch's 1996 cable channel, the most-watched cable news network since the early 2000s, with a conservative slant." },
  { id: "p-mainstream", term: "mainstream media", display: "mainstream media", area: "media", topic: "5.13", page: 645, keyTerm: true,
    meaning: "The traditional news organizations that still follow an objective news model." },
  { id: "p-media-bias", term: "media bias", display: "media bias", area: "media", topic: "5.13", page: 646, keyTerm: false,
    meaning: "Most national reporters vote Democratic and many outlets lean left, while the growth of ideological outlets has made slant part of the business model on both sides." },
  { id: "p-cyberpolarization", term: "cyberpolarization", display: "cyberpolarization", area: "media", topic: "5.13", page: 647, keyTerm: false,
    meaning: "Cass Sunstein's term for people retreating into self-made echo chambers, which lowers political knowledge and the quality of debate." },
  { id: "p-confirmation", term: "confirmation bias", display: "confirmation bias", area: "media", topic: "5.13", page: 649, keyTerm: true,
    meaning: "The tendency to seek out and interpret information in ways that confirm what one already believes." },
  { id: "p-consumer-driven", term: "consumer-driven media", display: "consumer-driven media", area: "media", topic: "5.13", page: 649, keyTerm: true,
    meaning: "Media whose content follows what consumers click and watch, shifting the gatekeeper role from journalists to audiences." },
  { id: "p-credibility", term: "credibility of news sources", display: "credibility of news sources", area: "media", topic: "5.13", page: 650, keyTerm: false,
    meaning: "Readers often cannot name the outlet behind what they share; media literacy helps citizens judge what is reliable." }
];

const govParticipationBank = [
  // =====================================================================
  // TOPIC 5.1 - VOTING RIGHTS AND MODELS OF VOTING BEHAVIOR
  // =====================================================================
  {
    id: "ge001", term: "electorate", area: "voting", topic: "5.1",
    questionType: "definition", difficulty: "easy",
    question: "In AMSCO's usage, the electorate is",
    options: ["the citizens who are eligible to vote", "the slate of electors pledged to a party's presidential nominee", "the share of registered voters who actually cast a ballot", "the officials in each county who run elections and certify results"],
    answer: "the citizens who are eligible to vote",
    explanation: "The electorate is everyone eligible to vote. Over U.S. history it expanded to include the working class, African Americans, women, DC residents and 18-year-olds. The share who actually vote is turnout."
  },
  {
    id: "ge002", term: "franchise", area: "voting", topic: "5.1",
    questionType: "definition", difficulty: "easy",
    question: "When historians say a group was granted \"the franchise,\" they mean the group gained",
    options: ["the right to run a business", "the right to vote", "a seat in the state legislature", "protection from unreasonable searches"],
    answer: "the right to vote",
    explanation: "Franchise and suffrage both mean the right to vote. States extended the franchise to white working-class men earlier than most countries did, while long denying it to women and African Americans."
  },
  {
    id: "ge003", term: "suffrage", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "medium",
    question: "The original Constitution forbade religious tests for federal office. How did that leave voting rights in the early republic?",
    options: ["Congress set uniform national suffrage rules for every state, so all adult white men could vote from 1789", "The Constitution guaranteed suffrage to all citizens but left the states to enforce it", "States set suffrage rules and could still impose religious tests, property requirements, and poll taxes", "Only federal elections had suffrage rules; state elections had no qualifications at all"],
    answer: "States set suffrage rules and could still impose religious tests, property requirements, and poll taxes",
    explanation: "The framers left voter qualifications to the states. Barring religious tests for office did nothing to stop religious, property or tax tests for voting, which is why reformers spent more than a century changing state laws and the Constitution."
  },
  {
    id: "ge004", term: "universal male suffrage", area: "voting", topic: "5.1",
    questionType: "process", difficulty: "medium",
    question: "What change during and after Andrew Jackson's presidency most increased voter participation?",
    options: ["The Fifteenth Amendment extended the vote to formerly enslaved men", "Congress required every state to choose its senators by popular vote", "States dropped property requirements for white men", "The states adopted secret, government-printed Australian ballots"],
    answer: "States dropped property requirements for white men",
    explanation: "Jackson, a self-made \"common man,\" called for ending the property requirement. The popular vote tripled between 1824 and 1828, and by 1830 almost all states had dropped it; North Carolina was last, in 1856."
  },
  {
    id: "ge005", term: "Fifteenth Amendment", area: "voting", topic: "5.1",
    questionType: "document", difficulty: "easy",
    question: "Which amendment says the right to vote shall not be denied \"on account of race, color, or previous condition of servitude\"?",
    options: ["the Fourteenth Amendment", "the Fifteenth Amendment", "the Nineteenth Amendment", "the Twenty-fourth Amendment"],
    answer: "the Fifteenth Amendment",
    explanation: "The Fifteenth (1870) was the first constitutional mandate affecting state voting requirements. The Fourteenth granted citizenship and equal protection; the Nineteenth addressed sex; the Twenty-fourth, poll taxes."
  },
  {
    id: "ge006", term: "Fifteenth Amendment", area: "voting", topic: "5.1",
    questionType: "case", difficulty: "hard",
    question: "Southern states used poll taxes, literacy tests, and grandfather clauses for decades without being struck down under the Fifteenth Amendment. Why?",
    options: ["The laws never explicitly denied anyone the vote on account of race", "The Fifteenth Amendment applied only to federal elections", "Congress had quietly repealed the Fifteenth Amendment's enforcement clause", "The Supreme Court had ruled the amendment unconstitutional"],
    answer: "The laws never explicitly denied anyone the vote on account of race",
    explanation: "These loopholes suppressed the Black vote while honoring the letter of the amendment. In Louisiana, registered Black voters fell from about 130,000 in 1896 to about 1,300 by 1904."
  },
  {
    id: "ge007", term: "poll tax", area: "voting", topic: "5.1",
    questionType: "definition", difficulty: "easy",
    question: "A poll tax was",
    options: ["a tax that pollsters paid to survey voters by phone", "a federal tax on the profits of political parties", "a fee that a citizen had to pay in order to vote", "a penalty for failing to vote in a federal election"],
    answer: "a fee that a citizen had to pay in order to vote",
    explanation: "AMSCO calls the poll tax one of the most effective ways to discourage Black voters. The Twenty-fourth Amendment banned it in federal elections, and the Court later struck it down in state elections too."
  },
  {
    id: "ge008", term: "grandfather clause", area: "voting", topic: "5.1",
    questionType: "application", difficulty: "medium",
    question: "Grandfather clauses were especially effective at suppressing Black votes because they",
    options: ["required every voter to prove that his grandfather had once been a property owner", "exempted men whose grandfathers could vote from literacy tests and poll taxes", "limited voting to men whose grandfathers had served in the Confederate army", "made registration permanent for anyone over the age of sixty"],
    answer: "exempted men whose grandfathers could vote from literacy tests and poll taxes",
    explanation: "Since few Black men's grandfathers could have voted before the Civil War, the exemption helped only whites, letting poor and illiterate white men vote while the tests kept Black citizens out. The Court struck it down in Guinn v. United States (1915)."
  },
  {
    id: "ge009", term: "literacy test", area: "voting", topic: "5.1",
    questionType: "case", difficulty: "medium",
    question: "Which law finally outlawed literacy tests as a condition of voting?",
    options: ["the Civil Rights Act of 1957", "the Voting Rights Act of 1965", "the Twenty-fourth Amendment", "the National Voter Registration Act"],
    answer: "the Voting Rights Act of 1965",
    explanation: "The Voting Rights Act banned literacy tests and placed states with voting tests and low turnout under federal supervision. The Twenty-fourth Amendment dealt with poll taxes, not tests."
  },
  {
    id: "ge010", term: "white primary", area: "voting", topic: "5.1",
    questionType: "case", difficulty: "medium",
    question: "In Smith v. Allwright (1944), the Supreme Court struck down the white primary as a violation of",
    options: ["the equal protection clause", "the establishment clause", "the Seventeenth Amendment", "the commerce clause"],
    answer: "the equal protection clause",
    explanation: "Southern Democratic parties had defined themselves as white men's clubs. Because winning the Democratic primary meant winning the seat in the one-party South, exclusion there meant exclusion from any real choice. Black registration rose sharply after Smith."
  },
  {
    id: "ge011", term: "white primary", area: "voting", topic: "5.1",
    questionType: "scenario", difficulty: "hard",
    question: "In the one-party South of the 1920s, a Black citizen could legally vote in the November election but was barred from the Democratic primary. Why did the primary ban matter so much?",
    options: ["The Democratic nominee almost always won, so the primary was the real election", "Primary voters also chose the state's presidential electors", "Anyone who skipped the primary was removed from the voter rolls", "The November ballot listed only those candidates who had won a primary vote that year"],
    answer: "The Democratic nominee almost always won, so the primary was the real election",
    explanation: "With Republicans barely competitive, the Democratic primary decided who held office. By 1915 thirteen southern states used the white primary, and Black voting reached an all-time low in the 1920s."
  },
  {
    id: "ge012", term: "Seventeenth Amendment", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "easy",
    question: "Before the Seventeenth Amendment (1913), U.S. senators were chosen by",
    options: ["the House of Representatives", "the voters of each state", "state legislatures", "the governor of each state"],
    answer: "state legislatures",
    explanation: "The framers' elite model let legislatures pick senators. The Seventeenth Amendment provided for popular election, so senators began paying closer attention to what ordinary voters in their states thought."
  },
  {
    id: "ge013", term: "Nineteenth Amendment", area: "voting", topic: "5.1",
    questionType: "process", difficulty: "medium",
    question: "Which sequence best describes the path to women's suffrage, as AMSCO presents it?",
    options: ["The Nineteenth Amendment was ratified first, then western states such as Wyoming slowly brought their own laws into line", "Congress passed a federal suffrage statute in 1872, the Supreme Court struck it down, then the states ratified an amendment", "Western states such as Wyoming admitted women first, both parties endorsed suffrage by 1916, then the Nineteenth Amendment was ratified in 1920", "Northeastern states admitted women first, the western states refused for decades, then Congress acted after World War II"],
    answer: "Western states such as Wyoming admitted women first, both parties endorsed suffrage by 1916, then the Nineteenth Amendment was ratified in 1920",
    explanation: "Wyoming, Idaho and Utah were early adopters; by 1914 eleven states let women vote. Both parties endorsed suffrage in 1916, suffragists picketed the White House, Wilson came around, and the amendment was ratified in 1920."
  },
  {
    id: "ge014", term: "Nineteenth Amendment", area: "voting", topic: "5.1",
    questionType: "document", difficulty: "easy",
    question: "Susan B. Anthony was convicted by an all-male jury after casting a ballot in New York in 1872. Which amendment would later make her vote legal?",
    options: ["the Nineteenth", "the Fifteenth", "the Seventeenth", "the Twenty-sixth"],
    answer: "the Nineteenth",
    explanation: "The Nineteenth Amendment (1920) bars denying the vote \"on account of sex.\" Anthony's protest vote came nearly fifty years earlier, when only the states could grant women the vote."
  },
  {
    id: "ge015", term: "Twenty-third Amendment", area: "voting", topic: "5.1",
    questionType: "definition", difficulty: "medium",
    question: "What did the Twenty-third Amendment (1961) give residents of Washington, DC?",
    options: ["Presidential electors, but never more than the least populous state has", "Two senators and one voting member of the House", "Full statehood, with congressional representation equal to the smallest state", "A single nonvoting delegate in the Electoral College"],
    answer: "Presidential electors, but never more than the least populous state has",
    explanation: "DC gets three electoral votes, capped at the smallest state's share, but still has no voting representation in Congress. AMSCO notes DC has more residents than Wyoming, which has three voting members."
  },
  {
    id: "ge016", term: "Twenty-fourth Amendment", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "hard",
    question: "When the Twenty-fourth Amendment was ratified in 1964, only four states still charged a poll tax. What did the amendment itself accomplish?",
    options: ["It banned poll taxes in every election at every level of government at once", "It banned literacy tests and poll taxes together in all southern states", "It let Congress set a single national fee for registering to vote", "It covered federal elections; the Court later banned state poll taxes too"],
    answer: "It covered federal elections; the Court later banned state poll taxes too",
    explanation: "The amendment covered federal elections only. The Supreme Court later held that poll taxes in state and local elections violated the Fourteenth Amendment's equal protection clause."
  },
  {
    id: "ge017", term: "Twenty-sixth Amendment", area: "voting", topic: "5.1",
    questionType: "process", difficulty: "medium",
    question: "Why did Congress propose the Twenty-sixth Amendment in 1971?",
    options: ["The Court let Congress set the age only for federal elections", "The Court had struck down every state law that allowed 18-year-olds to vote", "Several states refused to let veterans of any age vote while serving", "The Voting Rights Act had accidentally raised the national voting age to 21"],
    answer: "The Court let Congress set the age only for federal elections",
    explanation: "Congress lowered the voting age to 18 in 1970 amendments to the VRA, partly because draftees sent to Vietnam could not vote. The Court upheld that only for federal races, so an amendment was the clean fix, and it was ratified rapidly."
  },
  {
    id: "ge018", term: "Civil Rights Act of 1964", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "medium",
    question: "How does AMSCO distinguish the Civil Rights Act of 1957 from the Civil Rights Act of 1964 on voting?",
    options: ["The 1957 act banned poll taxes in federal races; the 1964 act banned them in state races", "The 1957 act created preclearance; the 1964 act ended it for most southern states", "The 1957 act lowered the voting age to 18; the 1964 act raised it back to 21", "1957 was the first since Reconstruction; 1964 was broader and also covered voting"],
    answer: "1957 was the first since Reconstruction; 1964 was broader and also covered voting",
    explanation: "The 1957 act targeted discrimination in registration and created an enforcement office in the Justice Department. The expansive 1964 act also covered voting, but the Voting Rights Act of 1965 proved far more effective."
  },
  {
    id: "ge019", term: "Voting Rights Act of 1965", area: "voting", topic: "5.1",
    questionType: "case", difficulty: "easy",
    question: "AMSCO calls which law the most effective in bringing Black citizens into the political process?",
    options: ["the Voting Rights Act of 1965", "the Civil Rights Act of 1957", "the Help America Vote Act", "the Twenty-third Amendment"],
    answer: "the Voting Rights Act of 1965",
    explanation: "By 1967, Black registration in six southern states rose from about 30 to more than 50 percent. Congress has renewed the law several times since it first expired in 1971."
  },
  {
    id: "ge020", term: "preclearance", area: "voting", topic: "5.1",
    questionType: "application", difficulty: "medium",
    question: "Under the Voting Rights Act's preclearance provision, a covered state that wanted to move polling places or redraw district lines had to",
    options: ["hold a statewide referendum on the change", "get federal approval before the change took effect", "wait until after the next presidential election", "submit the change to the state supreme court for review"],
    answer: "get federal approval before the change took effect",
    explanation: "Section 5 put covered states under federal supervision so they could not invent new loopholes - such as relocating polls or gerrymandering - to dilute Black voting power."
  },
  {
    id: "ge021", term: "Shelby County v. Holder", area: "voting", topic: "5.1",
    questionType: "case", difficulty: "hard",
    question: "What did the Supreme Court decide in Shelby County v. Holder (2013)?",
    options: ["The entire Voting Rights Act was unconstitutional and had to be repealed by Congress at once", "Preclearance had to be extended to every state rather than only southern ones", "The formula deciding which states needed preclearance no longer fit current conditions", "Voter ID laws violate the Fifteenth Amendment when they cause long lines"],
    answer: "The formula deciding which states needed preclearance no longer fit current conditions",
    explanation: "Roberts's majority said registration and turnout disparities that justified the formula had largely disappeared. Without a valid formula, preclearance applies to no one. Ginsburg's dissent compared it to throwing away an umbrella in a rainstorm."
  },
  {
    id: "ge022", term: "Shelby County v. Holder", area: "voting", topic: "5.1",
    questionType: "document", difficulty: "hard",
    question: "Dissenting in Shelby County, Justice Ginsburg wrote that discarding preclearance \"when it has worked and is continuing to work\" is \"like throwing away your umbrella in a rainstorm because you are not getting wet.\" Her point was that",
    options: ["voting discrimination had disappeared and preclearance was now unnecessary", "the progress the majority cited was evidence the protection still worked", "Congress lacked the power to protect voting rights in state elections", "the coverage formula should have been applied to northern states first"],
    answer: "the progress the majority cited was evidence the protection still worked",
    explanation: "The majority read rising turnout as proof the remedy was outdated; Ginsburg read the same data as proof the remedy was working - remove it, she warned, and the discrimination it blocked could return."
  },
  {
    id: "ge023", term: "rational-choice voting model", area: "voting", topic: "5.1",
    questionType: "application", difficulty: "easy",
    question: "A retiree studies the candidates' plans and votes for the one who promises to protect Social Security. This best fits the",
    options: ["party-line voting model", "rational-choice voting model", "retrospective voting model", "coattail effect"],
    answer: "rational-choice voting model",
    explanation: "Rational-choice voters consciously weigh what will most benefit them, or the values they care about, and vote accordingly. The model does not require self-interest - a young voter can rationally choose to protect retirees."
  },
  {
    id: "ge024", term: "rational-choice voting model", area: "voting", topic: "5.1",
    questionType: "scenario", difficulty: "hard",
    question: "Some wage-earning voters backed a candidate whose tax and regulatory plans might hurt them financially, because they prioritized immigration and gun rights. How does AMSCO classify their choice?",
    options: ["Still rational choice, since they consciously chose what mattered most to them", "Retrospective voting, since they were punishing the party then in power", "Not rational choice, because the model requires voting one's economic self-interest", "Party-line voting, since economic interests never outweigh party loyalty"],
    answer: "Still rational choice, since they consciously chose what mattered most to them",
    explanation: "Rational choice means deliberately voting for one's priorities. Those priorities can be values or issues other than the pocketbook, so voting against one's economic interest can still be a rational choice."
  },
  {
    id: "ge025", term: "retrospective voting model", area: "voting", topic: "5.1",
    questionType: "application", difficulty: "easy",
    question: "A voter blames the party in power for a recession that began on its watch and votes for the other party. This illustrates",
    options: ["prospective voting", "retrospective voting", "rational-choice voting", "split-ticket voting"],
    answer: "retrospective voting",
    explanation: "Retrospective voters look backward at a track record. In an open-seat race they may judge the incumbent party's record instead of an individual officeholder's."
  },
  {
    id: "ge026", term: "prospective voting model", area: "voting", topic: "5.1",
    questionType: "application", difficulty: "easy",
    question: "A voter supports a ballot measure legalizing casinos because she expects it to bring new jobs and tax revenue. This illustrates",
    options: ["retrospective voting", "party-line voting", "voter apathy", "prospective voting"],
    answer: "prospective voting",
    explanation: "Prospective voters look ahead at how a candidate or measure would affect their lives or government. AMSCO's example is exactly this casino question."
  },
  {
    id: "ge027", term: "prospective voting model", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing correctly matches the two voting models to their focus?",
    options: ["Retrospective: a candidate's past record. Prospective: what a candidate would do next", "Retrospective: what a candidate would do next. Prospective: a candidate's past record", "Retrospective: party loyalty. Prospective: the candidate's personal character", "Retrospective: the national economy. Prospective: only local and state issues"],
    answer: "Retrospective: a candidate's past record. Prospective: what a candidate would do next",
    explanation: "Retrospective looks back, prospective looks ahead. In the 2020 Democratic primary, voters weighing Sanders's sweeping plans against Biden's incremental ones were making prospective choices. Voters often blend both."
  },
  {
    id: "ge028", term: "party-line voting model", area: "voting", topic: "5.1",
    questionType: "definition", difficulty: "easy",
    question: "A lifelong Democrat votes for every Democrat on the ballot without studying the races. This best fits the",
    options: ["rational-choice voting model", "prospective voting model", "retrospective voting model", "party-line voting model"],
    answer: "party-line voting model",
    explanation: "Party-line voters back their party at nearly every opportunity. In 2016, about 89 percent of Democrats voted for Clinton and 90 percent of Republicans for Trump."
  },
  {
    id: "ge029", term: "party identification", area: "voting", topic: "5.1",
    questionType: "compare", difficulty: "medium",
    question: "According to AMSCO, what is the easiest way to predict a voter's choice?",
    options: ["Which party the voter listed on a registration form years earlier", "Whether the voter owns a home or rents", "Whether the voter self-identifies as a Democrat or Republican", "Which candidate spent the most on television advertising"],
    answer: "Whether the voter self-identifies as a Democrat or Republican",
    explanation: "Party identification - openly calling oneself a Democrat or Republican - predicts behavior better than registration, which some states do not even record."
  },
  {
    id: "ge030", term: "mixed", area: "voting", topic: "5.1",
    questionType: "scenario", difficulty: "hard",
    question: "In Alabama's 2017 special Senate election, a state that had voted solidly Republican for 20 years elected Democrat Doug Jones. What does AMSCO's account of this race show?",
    options: ["Party identification has no effect in special elections", "A candidate's character can outweigh even strong party loyalty", "Retrospective voting always favors whichever party is out of power", "Endorsements from a sitting president guarantee victory"],
    answer: "A candidate's character can outweigh even strong party loyalty",
    explanation: "Republican Roy Moore had President Trump's endorsement, but his defiance of court orders and abuse allegations drove away voters - even Alabama's other Republican senator. Jones's strong record, and a decisive Black turnout, won a close race."
  },

  // =====================================================================
  // TOPIC 5.2 - VOTER TURNOUT
  // =====================================================================
  {
    id: "ge031", term: "voter turnout", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "Which election typically has the highest voter turnout?",
    options: ["a congressional midterm election", "a county commission race", "a school board election", "a presidential general election"],
    answer: "a presidential general election",
    explanation: "Presidential contests draw the most voters. Midterms run lower - about 50 percent of eligible voters in 2018 - and county and municipal races only 15 to 35 percent."
  },
  {
    id: "ge032", term: "voter turnout", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "hard",
    question: "In 2016, about 59 percent of the voting-eligible population voted, 55 percent of the voting-age population, and about 70 percent of registered voters. Why do the three figures differ?",
    options: ["Each uses a different base population as its denominator", "Each comes from a different election held in 2016, so the voters were different", "Registered voters were counted twice when they voted absentee", "The voting-age figure leaves out citizens over 65, who vote most"],
    answer: "Each uses a different base population as its denominator",
    explanation: "The voting-age population includes people who cannot legally vote, such as noncitizens, so its rate is lowest. Counting only registered voters, who already took an extra step, gives the highest rate."
  },
  {
    id: "ge033", term: "voting-age population", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "medium",
    question: "The voting-age population includes",
    options: ["only citizens 18 or older who have registered to vote", "only citizens who voted in the previous presidential election", "everyone 18 or older, including some who cannot legally vote", "everyone 18 or older except naturalized citizens"],
    answer: "everyone 18 or older, including some who cannot legally vote",
    explanation: "Because the voting-age population counts people who are old enough but ineligible - noncitizens, for instance - turnout measured against it looks lower than against the voting-eligible population."
  },
  {
    id: "ge034", term: "voting-eligible population", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "medium",
    question: "A researcher wants a turnout figure that counts only citizens who could legally vote if they wished. Which denominator should she use?",
    options: ["the voting-age population", "the registered-voter rolls", "the voting-eligible population", "the total census population"],
    answer: "the voting-eligible population",
    explanation: "The voting-eligible population includes everyone legally able to vote whether or not registered. Registered voters is a narrower group, and the voting-age population includes the ineligible."
  },
  {
    id: "ge035", term: "voter registration", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "Why did states begin requiring voter registration in the late 1800s?",
    options: ["To raise revenue through registration fees", "To verify eligibility and stop repeat voting", "To allow political parties to choose who could vote", "To comply with the Twenty-sixth Amendment"],
    answer: "To verify eligibility and stop repeat voting",
    explanation: "Registration grew out of the organized corruption of the era. It lets officials prepare for an election, confirm qualifications, and assign each voter to a single polling place."
  },
  {
    id: "ge036", term: "wards", area: "voting", topic: "5.2",
    questionType: "process", difficulty: "medium",
    question: "Which list runs from the largest election unit to the smallest?",
    options: ["precinct, ward, county", "ward, county, precinct", "county, precinct, ward", "county, ward, precinct"],
    answer: "county, ward, precinct",
    explanation: "Counties, cities and towns are divided into wards, which are broken into precincts of roughly 500 to 1,000 voters, each assigned to one polling place."
  },
  {
    id: "ge037", term: "precincts", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "A precinct is",
    options: ["a congressional district drawn after each census", "the county office that certifies the election results", "a small area whose voters share one polling place", "a group of states that hold primaries on the same day"],
    answer: "a small area whose voters share one polling place",
    explanation: "Precinct size is set by the supervisor of elections. Every voter in a precinct casts a ballot at the same assigned polling place."
  },
  {
    id: "ge038", term: "polling place", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "easy",
    question: "A voter who lives in Precinct 14 shows up on election day at the community center assigned to her precinct. That community center is her",
    options: ["ward", "polling place", "board of elections", "caucus site"],
    answer: "polling place",
    explanation: "Each precinct votes at an assigned polling place, often a school or community center. Voting at the wrong one is one reason a voter might be handed a provisional ballot."
  },
  {
    id: "ge039", term: "mixed", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing correctly divides election responsibilities between the states and the federal government?",
    options: ["States: run registration and certify results. Federal: set the date of federal elections and enforce civil rights laws", "States: set the date of federal elections. Federal: run registration and certify every local result", "States: enforce federal campaign finance rules. Federal: draw the congressional district lines", "States: nothing beyond counting votes. Federal: everything else about running elections"],
    answer: "States: run registration and certify results. Federal: set the date of federal elections and enforce civil rights laws",
    explanation: "States set times and locations, choose ballot formats, make registration rules, draw district lines and certify results. The federal government sets federal election day, addresses suffrage by amendment, and enforces civil rights and campaign finance law."
  },
  {
    id: "ge040", term: "National Voter Registration Act", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "easy",
    question: "A citizen registers to vote while renewing her driver's license. This option exists because of",
    options: ["the Help America Vote Act", "the motor-voter law", "the Voting Rights Act of 1965", "the Twenty-sixth Amendment"],
    answer: "the motor-voter law",
    explanation: "The 1993 NVRA requires states to offer registration at agencies such as motor vehicle bureaus and to allow mail-in registration. About one in five registrants now signs up at a motor vehicle agency."
  },
  {
    id: "ge041", term: "National Voter Registration Act", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "What was the main goal of the National Voter Registration Act (1993)?",
    options: ["To replace punch-card ballots and lever machines with electronic ones", "To make registering easier and keep voter rolls accurate", "To require photo identification at every polling place", "To ban registration on election day in every state"],
    answer: "To make registering easier and keep voter rolls accurate",
    explanation: "The motor-voter law aimed to lift the burden of a special trip to register, expand registration locations and protect accurate rolls. Replacing voting machines came later, with the Help America Vote Act."
  },
  {
    id: "ge042", term: "Help America Vote Act", area: "voting", topic: "5.2",
    questionType: "process", difficulty: "medium",
    question: "The Help America Vote Act (2002) was Congress's response to",
    options: ["the Supreme Court's ruling in Shelby County v. Holder striking down preclearance", "long lines at polling places in the 2016 election", "the lowering of the voting age to 18 in 1971", "confusion and a contested recount in Florida in the 2000 election"],
    answer: "confusion and a contested recount in Florida in the 2000 election",
    explanation: "HAVA required electronic voting systems in place of punch cards and levers, accessible polling places, a chance to review a ballot before casting it, ID verification for new registrants, and absentee access for troops overseas."
  },
  {
    id: "ge043", term: "Help America Vote Act", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "hard",
    question: "Which requirement of the Help America Vote Act was aimed most directly at the voter confusion seen in Florida in 2000?",
    options: ["Requiring all states to offer registration at motor vehicle agencies", "Banning literacy tests and placing covered states under preclearance", "Letting voters review their choices and fix mistakes before the vote is final", "Allowing 17-year-olds to vote in primaries as long as they turn 18 by November"],
    answer: "Letting voters review their choices and fix mistakes before the vote is final",
    explanation: "Florida's 2000 ballots confused many voters, and the recount was halted by the Supreme Court. HAVA's review-and-correct provision lets a voter catch an error before the ballot is cast."
  },
  {
    id: "ge044", term: "Australian ballot", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "medium",
    question: "Which feature is part of the Australian ballot used in all U.S. states?",
    options: ["It is printed by each party and lists only that party's candidates", "It is cast aloud so neighbors can confirm the vote", "It is marked in private and printed at public expense", "It may be completed at home and returned by mail without a request"],
    answer: "It is marked in private and printed at public expense",
    explanation: "The Australian ballot must be printed and distributed at public expense, list all qualifying candidates, be available only at the polls, and be completed in private - all to make elections fair."
  },
  {
    id: "ge045", term: "provisional ballot", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "medium",
    question: "A voter arrives at the polls, but her name is missing from the rolls because she moved last year. What is she most likely to receive?",
    options: ["a provisional ballot", "an absentee ballot", "a blanket primary ballot", "a sample ballot"],
    answer: "a provisional ballot",
    explanation: "Provisional ballots are set aside until officials verify that the voter is registered and voting at the right place. They are also used in some states when a voter forgets required ID."
  },
  {
    id: "ge046", term: "absentee ballot", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "How has absentee voting changed in recent years, according to AMSCO?",
    options: ["Federal law now requires every voter to give a medical reason to vote absentee", "Most states have abolished absentee voting to prevent fraud", "Absentee ballots may now be cast only by members of the military", "Many states now allow no-excuse absentee voting and early in-person voting"],
    answer: "Many states now allow no-excuse absentee voting and early in-person voting",
    explanation: "Voters once needed an excuse such as illness or travel. In 2012 a third of Americans had voted before election day. Research on whether convenience voting raises turnout is mixed."
  },
  {
    id: "ge047", term: "absentee ballot", area: "voting", topic: "5.2",
    questionType: "scenario", difficulty: "hard",
    question: "A state adds early voting and no-excuse mail ballots. Based on the research AMSCO summarizes, what result is most likely?",
    options: ["A doubling of turnout in the very first election, which then holds steady afterward", "No effect at all, because convenience never affects turnout", "Modest or mixed effects on overall turnout, with gains for some groups", "A large drop in turnout, because voters forget to mail ballots"],
    answer: "Modest or mixed effects on overall turnout, with gains for some groups",
    explanation: "Studies range from 2-to-4-point gains to slight decreases. More consistent findings: early in-person voting raised Black turnout, and same-day registration raised turnout somewhat. Oregon's automatic registration may have added 4 points."
  },
  {
    id: "ge048", term: "voter ID laws", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "hard",
    question: "How does AMSCO describe the debate over voter ID laws?",
    options: ["Both parties agree the laws are needed, so they pass with bipartisan majorities", "Supporters cite fraud prevention; critics say they burden groups less likely to have ID", "The Supreme Court has struck down every state's photo-ID requirement as unconstitutional", "The laws apply only to absentee ballots, so they do not affect polling places"],
    answer: "Supporters cite fraud prevention; critics say they burden groups less likely to have ID",
    explanation: "Republican majorities passed most of the laws. The Court upheld Indiana's photo-ID law in 2008, though appeals courts have struck down others. About 25 percent of eligible Black voters lack ID, versus 9 percent of white voters."
  },
  {
    id: "ge049", term: "voter ID laws", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "hard",
    question: "Minority voters are six times as likely as white voters to wait more than an hour at the polls. Why does AMSCO treat long lines as a turnout issue?",
    options: ["Polling places must close early once lines exceed an hour", "Long lines are illegal under the Help America Vote Act", "Voters in long lines are automatically given provisional ballots", "Each hour in line makes a voter less likely to vote next time"],
    answer: "Each hour in line makes a voter less likely to vote next time",
    explanation: "One study estimates each hour in line cuts the chance of voting in the next election by 1 percent, and hourly workers lose wages while they wait. Precincts with fewer machines and poll workers make the wait longest."
  },
  {
    id: "ge050", term: "midterm elections", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "Federal elections held halfway through a president's term are called",
    options: ["primary elections", "general elections", "special elections", "midterm elections"],
    answer: "midterm elections",
    explanation: "Midterms draw fewer voters than presidential elections - in 2018 about half the eligible population, which was actually an unusually high figure."
  },
  {
    id: "ge051", term: "voter apathy", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "A citizen who is eligible to vote stays home because he simply does not care who wins. This is",
    options: ["political efficacy", "a gender gap", "voter apathy", "a split ticket"],
    answer: "voter apathy",
    explanation: "Apathy is a lack of concern for the outcome. AMSCO notes some nonvoters are generally satisfied with government, and others feel their vote will not matter."
  },
  {
    id: "ge052", term: "political efficacy", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "medium",
    question: "A voter whose candidates have lost three elections in a row says, \"My vote doesn't change anything,\" and stops voting. Her problem is low",
    options: ["party identification", "voter registration", "ballot access", "political efficacy"],
    answer: "political efficacy",
    explanation: "Political efficacy is the sense that one's participation makes a difference. Supporting losers or not seeing promised change erodes it and gives people little reason to vote next time."
  },
  {
    id: "ge053", term: "political efficacy", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "hard",
    question: "Which statement best distinguishes voter apathy from low political efficacy?",
    options: ["Apathy means not caring who wins; low efficacy means caring but doubting one's vote matters", "Apathy means doubting that one's vote matters; low efficacy means not caring at all who wins", "Apathy affects only young voters, while low efficacy affects only older voters", "They are two terms for the same thing and are used interchangeably"],
    answer: "Apathy means not caring who wins; low efficacy means caring but doubting one's vote matters",
    explanation: "Both keep people home, but for different reasons. An apathetic citizen lacks concern for the outcome; a citizen with low efficacy may care deeply but feel powerless."
  },
  {
    id: "ge054", term: "voting blocs", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "easy",
    question: "Groups of voters who share a trait, such as age or religion, and tend to vote in noticeable patterns are called",
    options: ["precincts", "voting blocs", "linkage institutions", "issue networks"],
    answer: "voting blocs",
    explanation: "Older, better-educated, wealthier citizens, churchgoers, veterans and members of civic groups vote at higher rates. Blocs such as evangelicals or union members tend to lean one way."
  },
  {
    id: "ge055", term: "gender gap", area: "voting", topic: "5.2",
    questionType: "definition", difficulty: "medium",
    question: "The gender gap refers to",
    options: ["differences in political views and votes between men and women", "the shortage of women running for Congress", "the gap in pay between the male and female staff members of a campaign", "laws that once kept women from serving on juries"],
    answer: "differences in political views and votes between men and women",
    explanation: "Women tend to oppose harsh punishments, favor welfare spending and be less war-prone, so they have leaned Democratic. In 2016, women backed Clinton 54 to 42 percent while men backed Trump 53 to 41."
  },
  {
    id: "ge056", term: "gender gap", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "hard",
    question: "According to AMSCO, which comparison of women voters in 2016 is accurate?",
    options: ["Married and unmarried women voted almost identically", "Unmarried women favored Trump, while married women strongly favored Clinton", "Women turned out at lower rates than men for the first time since 1980", "Married women favored Trump, while unmarried women strongly favored Clinton"],
    answer: "Married women favored Trump, while unmarried women strongly favored Clinton",
    explanation: "Married women chose Trump 56 to 42 percent; unmarried women chose Clinton 62 to 35. Married women tend to be moral traditionalists; single women stress health care, jobs and education. Women have outvoted men since 1980."
  },
  {
    id: "ge057", term: "voting blocs", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "Which comparison of age groups in the 2016 election matches AMSCO's data?",
    options: ["Voters 65 and older turned out at about 71 percent; voters 18 to 29 at about 46 percent", "Voters 18 to 29 turned out at about 71 percent; voters 65 and older at about 46 percent", "Both age groups turned out at nearly the same rate, about 60 percent", "Young voters outvoted seniors for the first time since the Twenty-sixth Amendment"],
    answer: "Voters 65 and older turned out at about 71 percent; voters 18 to 29 at about 46 percent",
    explanation: "Seniors have voting habits, experience and more at stake, such as property and Social Security. Young voters move often and have less settled views, though their turnout jumped in 2008."
  },
  {
    id: "ge058", term: "voting blocs", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "medium",
    question: "Which voting bloc does AMSCO describe as the largest religious group and a reliable Republican base?",
    options: ["white evangelical Protestants", "Catholics", "Jewish voters", "religiously unaffiliated voters"],
    answer: "white evangelical Protestants",
    explanation: "Evangelicals backed Trump by about 80 percent in 2016. Catholics now split between parties, and Jewish voters, about 2 percent of the electorate, vote heavily Democratic and turn out at high rates."
  },
  {
    id: "ge059", term: "voting blocs", area: "voting", topic: "5.2",
    questionType: "scenario", difficulty: "hard",
    question: "Why does AMSCO say the Catholic vote is no longer a reliable Democratic bloc?",
    options: ["The Catholic Church formally endorsed the Republican Party in 1960", "Catholics stopped voting after John Kennedy's election", "Most Catholics now register as independents, so they cannot vote in primaries", "Catholics span many demographics, and church teachings cut both ways"],
    answer: "Catholics span many demographics, and church teachings cut both ways",
    explanation: "Catholics are about a quarter of the country - rich and poor, white and Latino, urban and suburban. The church's opposition to abortion aligns with Republicans; its opposition to the death penalty and stress on charity align with Democrats."
  },
  {
    id: "ge060", term: "voting blocs", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "In 2012, Black turnout surpassed white turnout for the first time. What happened in 2016, according to AMSCO?",
    options: ["Black turnout rose again to a new record high", "Black voters split evenly between the two parties", "Black turnout fell to about 60 percent", "Black voters shifted heavily to the Republican Party"],
    answer: "Black turnout fell to about 60 percent",
    explanation: "In 2012, 66.2 percent of Black citizens voted versus 64.1 percent of white citizens, and about 95 percent backed Obama. Turnout dropped to 59.6 percent in 2016."
  },
  {
    id: "ge061", term: "mixed", area: "voting", topic: "5.2",
    questionType: "compare", difficulty: "medium",
    question: "Which characteristic is associated with higher voter turnout, according to AMSCO?",
    options: ["being younger and having recently moved to a new address", "lacking a high school diploma", "being a first-time registrant", "being older, wealthier, and better educated"],
    answer: "being older, wealthier, and better educated",
    explanation: "Older, better-educated, wealthier citizens, churchgoers, veterans and civic group members vote most. Voters without a high school diploma turned out at only about 33 percent in 2016."
  },
  {
    id: "ge062", term: "mixed", area: "voting", topic: "5.2",
    questionType: "application", difficulty: "hard",
    question: "Among selected democracies, U.S. turnout (about 58 percent) trailed countries such as Denmark and Australia (above 82 percent). Which explanation fits AMSCO's discussion of U.S. turnout?",
    options: ["The Constitution forbids states from making it easier to register", "Only property owners may vote in most U.S. states", "Americans may vote only in presidential elections", "Frequent elections, registration hurdles, and apathy"],
    answer: "Frequent elections, registration hurdles, and apathy",
    explanation: "The United States holds a large number of elections, requires advance registration in most states, and has many citizens who feel satisfied or powerless. Structural barriers like long lines and ID rules matter too."
  },

  // =====================================================================
  // TOPIC 5.3 - POLITICAL PARTIES
  // =====================================================================
  {
    id: "ge063", term: "linkage institutions", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "easy",
    question: "Political parties, interest groups, elections, and the media are all called linkage institutions because they",
    options: ["link the three branches of the federal government to one another", "connect people with their government", "connect state governments to the national government through grants", "link American policy to the policies of allied nations"],
    answer: "connect people with their government",
    explanation: "Linkage institutions are channels between citizens and government: they keep people informed, carry opinion to officials, and try to shape public opinion and policy."
  },
  {
    id: "ge064", term: "linkage institutions", area: "parties", topic: "5.3",
    questionType: "application", difficulty: "medium",
    question: "Local party members hold monthly meetings, drive neighbors to the polls, and gather at a restaurant to watch returns. How does AMSCO interpret these routine activities?",
    options: ["They are mainly social events that have little or nothing to do with how government works", "They are illegal coordination between parties and polling places", "They link voters to government and build social and political bonds among members", "They are required by federal law for any party that wants ballot access"],
    answer: "They link voters to government and build social and political bonds among members",
    explanation: "Everyday party life connects people to the electorate and to one another, giving ordinary citizens access to participation - the core linkage function of parties."
  },
  {
    id: "ge065", term: "Democratic Party", area: "parties", topic: "5.3",
    questionType: "compare", difficulty: "easy",
    question: "Which set of positions does AMSCO associate with the modern Democratic Party?",
    options: ["More government services, aggressive efforts for minority rights, and stronger environmental protection", "A strong national defense, reduced government spending, and limited regulation of business", "Abolishing the welfare state and opting out of Social Security entirely", "Strict states' rights and opposition to federal civil rights laws"],
    answer: "More government services, aggressive efforts for minority rights, and stronger environmental protection",
    explanation: "Today's Democrats favor government programs to solve public problems. The second option describes modern Republicans; the third, Libertarians; the last, the Democratic Party of the 1800s."
  },
  {
    id: "ge066", term: "Republican Party", area: "parties", topic: "5.3",
    questionType: "compare", difficulty: "easy",
    question: "Which set of positions does AMSCO associate with the modern Republican Party?",
    options: ["More government services and stronger protections for the environment", "Public ownership of railroads, banks, and other major industries", "Abolition of slavery and a high tariff to fund internal improvements", "A strong defense, less spending, and limited business regulation"],
    answer: "A strong defense, less spending, and limited business regulation",
    explanation: "The modern GOP holds a conservative doctrine. AMSCO stresses how much both parties have changed: Republicans went from the antislavery party of Lincoln to a fiscally conservative party."
  },
  {
    id: "ge067", term: "robocalls", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "easy",
    question: "Prerecorded phone messages delivered automatically to thousands of voters to urge them to support a party's candidates are called",
    options: ["push polls", "dark ads", "sound bites", "robocalls"],
    answer: "robocalls",
    explanation: "Parties use robocalls alongside phone banks, canvassing and email. AMSCO notes a personal \"shoe-leather campaign\" can win more votes than an impersonal blast."
  },
  {
    id: "ge068", term: "platform", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "easy",
    question: "A party's platform is",
    options: ["the stage where its nominee gives the acceptance speech", "its written list of beliefs and political goals", "its list of approved candidates for each state", "the rules for awarding its convention delegates"],
    answer: "its written list of beliefs and political goals",
    explanation: "The platform is drafted by a committee appointed by party leaders and adopted at the national convention. Most citizens never read it, but its wording can signal where a party is heading."
  },
  {
    id: "ge069", term: "platform", area: "parties", topic: "5.3",
    questionType: "scenario", difficulty: "hard",
    question: "In 2016, runner-up Bernie Sanders named five of the 15 members of the Democratic platform committee, and the platform adopted his call for a $15 minimum wage. Why would a party give a defeated candidate that much influence?",
    options: ["The party needs the runner-up's primary voters to turn out for its nominee in November", "Party rules require the platform to be written entirely by whoever finishes in second place", "Federal election law gives every primary candidate seats on the platform committee", "The winning nominee is barred from influencing the party platform"],
    answer: "The party needs the runner-up's primary voters to turn out for its nominee in November",
    explanation: "AMSCO calls the move both principled and practical: Sanders's supporters voted in the primaries, the party wants them represented, and it needs them in the general election."
  },
  {
    id: "ge070", term: "national convention", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "easy",
    question: "At a party's national convention, the party",
    options: ["certifies the results of the November general election", "chooses the members of the Federal Election Commission", "selects the Speaker of the House for the next Congress", "adopts a platform and nominates its candidate"],
    answer: "adopts a platform and nominates its candidate",
    explanation: "Conventions bring together delegates chosen in primaries and caucuses. Because nominees are usually decided long before, modern conventions are less suspenseful than they once were."
  },
  {
    id: "ge071", term: "war chest", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "easy",
    question: "A candidate's war chest is",
    options: ["the money a candidate has gathered to pay for a campaign", "a confidential file of opposition research on rival candidates", "the set of issues a candidate refuses to discuss", "a fund the party keeps for contested recounts"],
    answer: "the money a candidate has gathered to pay for a campaign",
    explanation: "Popular incumbents or officials moving up may already hold a large war chest. Television and online advertising usually make up the largest part of a campaign's bill."
  },
  {
    id: "ge072", term: "social media", area: "parties", topic: "5.3",
    questionType: "application", difficulty: "medium",
    question: "Why are social media such powerful tools for parties, according to AMSCO?",
    options: ["They are the only medium on which federal law allows parties to advertise", "They spread messages, build brands, and supply data to target voters", "They have replaced television as the main news source for voters over 65", "They let parties avoid all campaign finance disclosure requirements"],
    answer: "They spread messages, build brands, and supply data to target voters",
    explanation: "As of 2017 about two-thirds of Americans got some news from social media. The data these platforms generate lets parties pinpoint which voters and donors to reach."
  },
  {
    id: "ge073", term: "Democratic National Committee", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "medium",
    question: "Which statement about the Democratic and Republican National Committees is accurate?",
    options: ["Each is a committee of Congress that writes the federal laws governing elections", "Each is a federal agency that certifies presidential election results", "Each runs its party's machinery, drafting the platform and managing recruitment and mobilization", "Each is chosen by the Federal Election Commission every four years"],
    answer: "Each runs its party's machinery, drafting the platform and managing recruitment and mobilization",
    explanation: "The DNC and RNC are party organizations, not government bodies. Their staffs survey members, meet allied interest groups and coordinate with congressional leaders."
  },
  {
    id: "ge074", term: "Republican National Committee", area: "parties", topic: "5.3",
    questionType: "application", difficulty: "medium",
    question: "Party organizations may give a federal candidate only $5,000 per election. How can the Republican National Committee still spend heavily to help a candidate?",
    options: ["By running its own uncoordinated ads in the district", "By loaning the candidate unlimited funds that never have to be repaid", "By asking the FEC to waive the limit for close races", "By transferring the money through the candidate's spouse"],
    answer: "By running its own uncoordinated ads in the district",
    explanation: "Parties can make unlimited non-coordinated expenditures - for example, TV ads promoting the candidate or attacking the opponent - as long as the candidate is not involved."
  },
  {
    id: "ge075", term: "national chairperson", area: "parties", topic: "5.3",
    questionType: "compare", difficulty: "medium",
    question: "How does AMSCO describe the role of a party's national chairperson?",
    options: ["A federal official, confirmed by the Senate, who certifies the party's nominee", "The party's presidential nominee, who automatically takes the post after the convention", "The chief strategist who runs the party machinery, while a leading officeholder is often the public face", "The member of Congress who leads the party's caucus in the House"],
    answer: "The chief strategist who runs the party machinery, while a leading officeholder is often the public face",
    explanation: "The chair's post is nongovernmental. Past chairs include George H.W. Bush and Howard Dean; in 2017 Republicans chose Ronna Romney McDaniel and Democrats chose Tom Perez."
  },
  {
    id: "ge076", term: "Congressional Campaign Committees", area: "parties", topic: "5.3",
    questionType: "definition", difficulty: "hard",
    question: "The National Republican Senatorial Committee and the Democratic Congressional Campaign Committee are examples of",
    options: ["standing committees of Congress that write election law", "independent Super PACs that may not coordinate with candidates", "federal agencies that distribute public campaign funds", "Hill committees that work to elect party members to Congress"],
    answer: "Hill committees that work to elect party members to Congress",
    explanation: "The four Hill committees are made up of members of Congress with permanent staffs. They recruit, poll, raise and give money, and buy ads - each spent between $130 million and $220 million in 2016."
  },
  {
    id: "ge077", term: "mixed", area: "parties", topic: "5.3",
    questionType: "compare", difficulty: "medium",
    question: "AMSCO lists five functions of political parties. Which is NOT one of them?",
    options: ["certifying election results after the votes are counted", "mobilizing and educating voters", "recruiting candidates and managing campaigns", "providing committee and party leadership in the legislature"],
    answer: "certifying election results after the votes are counted",
    explanation: "Parties mobilize and educate voters, write platforms, recruit candidates, manage campaigns and organize legislatures. Certifying results is the job of state and county election officials."
  },
  {
    id: "ge078", term: "mixed", area: "parties", topic: "5.3",
    questionType: "application", difficulty: "hard",
    question: "After losing the 2012 presidential race, the Republican \"autopsy report\" urged more outreach to Hispanics and young voters. What happened in 2016, according to AMSCO?",
    options: ["The party followed the report closely and won the popular vote by a wide margin", "The party abandoned its platform entirely and let the nominee write a new one", "The report's authors formed a splinter party that cost Republicans the election", "The nominee ignored it yet won the Electoral College"],
    answer: "The nominee ignored it yet won the Electoral College",
    explanation: "Trump took a hard line on illegal immigration and kept opposition to gay marriage while promoting protectionist trade, attracting blue-collar voters who had voted Democratic. He lost the popular vote but won the Electoral College."
  },

  // =====================================================================
  // TOPIC 5.4 - HOW AND WHY POLITICAL PARTIES CHANGE AND ADAPT
  // =====================================================================
  {
    id: "ge079", term: "candidate-centered campaigns", area: "parties", topic: "5.4",
    questionType: "process", difficulty: "medium",
    question: "Which two developments of the 1960s does AMSCO credit with shifting elections toward candidate-centered campaigns?",
    options: ["The Twenty-sixth Amendment added young voters, and the Electoral College was abolished", "Television let candidates build personal followings, and the era's turmoil bred distrust of parties", "Federal law banned party labels on ballots, and primaries replaced conventions", "Radio replaced newspapers, and the parties merged their national committees"],
    answer: "Television let candidates build personal followings, and the era's turmoil bred distrust of parties",
    explanation: "Television rewarded personality over party label, and Vietnam, riots and Nixon's deceptions shook faith in all institutions. Candidates who build their own campaigns owe less to party elites."
  },
  {
    id: "ge080", term: "candidate-centered campaigns", area: "parties", topic: "5.4",
    questionType: "application", difficulty: "hard",
    question: "A congressional candidate's yard signs and TV ads highlight her military service and business success but never mention her party. Which trend does this reflect?",
    options: ["candidate-centered campaigning", "party realignment", "the coattail effect", "party-line voting"],
    answer: "candidate-centered campaigning",
    explanation: "In candidate-centered campaigns, the emphasis falls on the person, not the party label. Social media lets candidates speak directly to voters, weakening party power further."
  },
  {
    id: "ge081", term: "McGovern-Fraser Commission", area: "parties", topic: "5.4",
    questionType: "case", difficulty: "medium",
    question: "What prompted the Democratic Party to create the McGovern-Fraser Commission?",
    options: ["The party lost every southern state in 1964 after passing the Civil Rights Act", "A Supreme Court ruling struck down closed primaries in most states", "Its 1968 convention picked Humphrey, who had run in no primaries", "Ralph Nader's Green Party candidacy cost the party the 2000 election"],
    answer: "Its 1968 convention picked Humphrey, who had run in no primaries",
    explanation: "The televised spectacle showed older party regulars deciding the nomination while young draft-age members were shut out. The commission rewrote rules to guarantee representation for minorities, women and young voters."
  },
  {
    id: "ge082", term: "McGovern-Fraser Commission", area: "parties", topic: "5.4",
    questionType: "compare", difficulty: "hard",
    question: "How did the creation of superdelegates relate to the McGovern-Fraser reforms?",
    options: ["It partly reversed them, restoring independence to party elites after Democrats kept losing", "It completed them by removing all party officials from the nominating process", "It was required by them, since the commission called for unpledged delegates", "It had no connection at all, since superdelegates were created by the Republican Party instead"],
    answer: "It partly reversed them, restoring independence to party elites after Democrats kept losing",
    explanation: "McGovern-Fraser opened the process to rank-and-file voters. A decade later, after winning only one presidential race, Democrats added superdelegates - officials not bound by any primary vote - to give elites more say."
  },
  {
    id: "ge083", term: "superdelegates", area: "parties", topic: "5.4",
    questionType: "definition", difficulty: "medium",
    question: "Superdelegates are",
    options: ["party leaders and officials not bound by any primary vote", "delegates chosen in the states that hold primaries on Super Tuesday", "Republican delegates awarded as a bonus to states that vote reliably Republican", "electors who may vote for any presidential candidate in the Electoral College"],
    answer: "party leaders and officials not bound by any primary vote",
    explanation: "Superdelegates include Democratic members of Congress, governors and big-city mayors. Recent reforms have limited their independence in the interest of making nominations more democratic."
  },
  {
    id: "ge084", term: "party realignment", area: "parties", topic: "5.4",
    questionType: "definition", difficulty: "medium",
    question: "Which statement best defines a party realignment?",
    options: ["A temporary swing in one election caused by an unpopular candidate", "A lasting shift in the party that large blocs of voters support", "The redrawing of district lines after each census", "A rule change in how a party awards convention delegates"],
    answer: "A lasting shift in the party that large blocs of voters support",
    explanation: "Realignments come when a party is so badly defeated that a new one emerges, or when a crisis moves large blocs from one party to another. Most scholars count five national realignments."
  },
  {
    id: "ge085", term: "critical elections", area: "parties", topic: "5.4",
    questionType: "application", difficulty: "medium",
    question: "In 1932, Franklin Roosevelt's victory began a generation of Democratic dominance, and for the first time more Black voters chose Democrats than Republicans. An election like this is called",
    options: ["a midterm election", "a general primary", "a critical election", "a dealigning election"],
    answer: "a critical election",
    explanation: "Critical elections reveal sharp, lasting changes in party loyalty. 1860, 1896 and 1932 are classic examples."
  },
  {
    id: "ge086", term: "Democratic-Republicans", area: "parties", topic: "5.4",
    questionType: "compare", difficulty: "easy",
    question: "The Democratic-Republicans, or Jeffersonians, differed from the Federalists mainly by",
    options: ["favoring a national bank and loose interpretation of the Constitution", "opposing the expansion of voting rights to any new groups", "emphasizing states' rights over a strong national government", "supporting a return to rule under the Articles of Confederation"],
    answer: "emphasizing states' rights over a strong national government",
    explanation: "Jefferson's party put less weight on a strong Union and more on states' rights. It dominated after 1800 as the Federalists faded, through the so-called Era of Good Feelings."
  },
  {
    id: "ge087", term: "Jacksonian Democracy", area: "parties", topic: "5.4",
    questionType: "definition", difficulty: "medium",
    question: "Jacksonian Democracy refers to",
    options: ["the movement to abolish slavery that later formed the Republican Party", "the rise of the common man in politics as property limits fell", "Jefferson's belief that government governs best when it governs least", "the alliance of Democrats and Populists behind William Jennings Bryan in 1896"],
    answer: "the rise of the common man in politics as property limits fell",
    explanation: "Jackson won in 1828 with western farmers' support. His Democrats built state and local organizations, rewarded loyalists with government jobs (patronage), and helped pioneer nominating conventions."
  },
  {
    id: "ge088", term: "Whig Party", area: "parties", topic: "5.4",
    questionType: "compare", difficulty: "medium",
    question: "What did the Whig Party stand for, and what destroyed it?",
    options: ["A strong central government and national bank; it split over slavery", "States' rights and strict construction; it collapsed after losing the Civil War", "Prohibition of alcohol; it faded once the Eighteenth Amendment passed", "Free silver and farmers' relief; it merged with the Democrats in 1896"],
    answer: "A strong central government and national bank; it split over slavery",
    explanation: "Jackson's opponents formed the Whigs, drawing eastern capitalists, bankers and merchants from both North and South. Slavery split them in the 1850s, and the Republican Party rose in their place."
  },
  {
    id: "ge089", term: "Republican Party", area: "parties", topic: "5.4",
    questionType: "process", difficulty: "hard",
    question: "Which sequence describes the Republican Party's origins and early dominance?",
    options: ["Founded in 1854 by former Whigs, abolitionists, and northern Democrats; won with Lincoln in 1860; dominated until 1932", "Founded by Jefferson in 1800; split in 1824; reunited under Lincoln in 1860; dominated until 1896", "Founded by Jackson's supporters in 1828; lost the South in 1860; dominated after the New Deal", "Founded as a third party in 1912; absorbed the Progressives; won the presidency under Hoover"],
    answer: "Founded in 1854 by former Whigs, abolitionists, and northern Democrats; won with Lincoln in 1860; dominated until 1932",
    explanation: "The Republicans formed as the Whigs collapsed over slavery. Lincoln's 1860 victory was the last time a party that began as a third party won the White House, and the GOP led national politics from 1860 to 1932."
  },
  {
    id: "ge090", term: "party realignment", area: "parties", topic: "5.4",
    questionType: "case", difficulty: "hard",
    question: "What realigned voters in the critical election of 1896?",
    options: ["Slavery, as the new Republican Party swept the northern states", "The Great Depression, as the New Deal coalition formed around Roosevelt", "Civil rights, as the Deep South voted Republican for the first time", "Economic depression, splitting farmers and workers from business"],
    answer: "Economic depression, splitting farmers and workers from business",
    explanation: "The panics of the 1880s and 1890s hit the South and Midwest. Republicans aligned with business, industry and immigrant groups, beginning the divide between free-market Republicans and regulation-minded Democrats."
  },
  {
    id: "ge091", term: "New Deal Coalition", area: "parties", topic: "5.4",
    questionType: "definition", difficulty: "medium",
    question: "Which groups made up Franklin Roosevelt's New Deal Coalition?",
    options: ["Business leaders, bankers, and Protestant reformers in the industrial North", "Western farmers and small landowners who opposed the national bank", "labor, farmers, minorities, white southerners, immigrants, and the poor", "Evangelical voters and suburban homeowners in the Sun Belt"],
    answer: "labor, farmers, minorities, white southerners, immigrants, and the poor",
    explanation: "This massive coalition sent Roosevelt to the White House four times and let Democrats dominate Congress for a generation. Most scholars date its breakup to 1968."
  },
  {
    id: "ge092", term: "New Deal Coalition", area: "parties", topic: "5.4",
    questionType: "scenario", difficulty: "hard",
    question: "President Lyndon Johnson predicted his party would lose the South for a generation when he signed the Civil Rights Act of 1964. What happened next, according to AMSCO?",
    options: ["White southerners left the New Deal Coalition for the Republicans, beginning with Goldwater's Deep South wins", "Black voters left the Democratic Party in large numbers to protest the law", "Southern Democrats formed a permanent third party that still holds congressional seats", "The South became the Democrats' most reliable region for the next forty years"],
    answer: "White southerners left the New Deal Coalition for the Republicans, beginning with Goldwater's Deep South wins",
    explanation: "In 1964 Goldwater carried the Deep South, long the \"Solid South\" for Democrats. Busing and abortion rulings pushed more conservatives to the GOP, while labor, Jews, Black voters and urbanites stayed Democratic."
  },
  {
    id: "ge093", term: "divided government", area: "parties", topic: "5.4",
    questionType: "definition", difficulty: "easy",
    question: "Divided government exists when",
    options: ["the House and Senate meet in separate buildings", "the Supreme Court splits 5:4 on a major case", "the parties split control of Congress and the presidency", "a state's electors split their votes between candidates"],
    answer: "the parties split control of Congress and the presidency",
    explanation: "Divided government became common after 1968 as voters split their tickets. It is one sign of the party dealignment of that era."
  },
  {
    id: "ge094", term: "party dealignment", area: "parties", topic: "5.4",
    questionType: "compare", difficulty: "hard",
    question: "How does party dealignment differ from party realignment?",
    options: ["In dealignment voters drift away from both parties; in realignment they shift from one party to the other", "In dealignment voters shift to the other party; in realignment they leave both parties", "Dealignment happens only in midterms; realignment happens only in presidential years", "Dealignment is caused by third parties; realignment is caused by the Supreme Court"],
    answer: "In dealignment voters drift away from both parties; in realignment they shift from one party to the other",
    explanation: "After Vietnam and Watergate, many citizens became independents or tuned out. Party loyalty fell, ticket splitting rose, turnout dropped - but the parties' ideological paths stayed similar."
  },
  {
    id: "ge095", term: "party dealignment", area: "parties", topic: "5.4",
    questionType: "application", difficulty: "medium",
    question: "Which development is the clearest evidence of party dealignment?",
    options: ["A party winning the presidency for the fifth straight time", "A third party replacing one of the two major parties", "A growing number of independents who split their tickets", "Higher turnout among strong party identifiers"],
    answer: "A growing number of independents who split their tickets",
    explanation: "Dealignment weakens loyalty to both parties. Independents who vote for candidates of both parties produce divided government, common at the federal level since 1968."
  },
  {
    id: "ge096", term: "voter data and psychographics", area: "parties", topic: "5.4",
    questionType: "compare", difficulty: "medium",
    question: "How do psychographics differ from demographics in party outreach?",
    options: ["Demographics describe who voters are; psychographics explain why they vote as they do", "Demographics explain why voters vote; psychographics describe who the voters are", "Demographics apply only to primary elections; psychographics apply only to general elections", "Demographics are gathered by parties; psychographics are gathered only by the Census"],
    answer: "Demographics describe who voters are; psychographics explain why they vote as they do",
    explanation: "Demographics cover race, gender, age and neighborhood. Psychographics use personality, lifestyle, values and habits. The Cambridge Analytica case showed how such data can be abused."
  },
  {
    id: "ge097", term: "voter data and psychographics", area: "parties", topic: "5.4",
    questionType: "document", difficulty: "hard",
    question: "Slate described the Obama campaign's 2012 \"Project Narwhal\" as linking once-separate data so that a message about contraception could go only to women \"whom canvassers have personally discussed reproductive views\" with. What does this show about how parties adapt?",
    options: ["Parties have stopped using voter data because of privacy laws", "Email has replaced canvassing as the only way parties reach voters", "Data technology lets parties aim each message at receptive voters", "Campaigns now send identical messages to every registered voter"],
    answer: "Data technology lets parties aim each message at receptive voters",
    explanation: "Parties must keep up with communication and data technology. Integrated databases let a campaign decide exactly who gets which message - Romney's campaign countered with its own Project ORCA."
  },
  {
    id: "ge098", term: "mixed", area: "parties", topic: "5.4",
    questionType: "application", difficulty: "hard",
    question: "Early in the 2008 primaries, Barack Obama spoke broadly of \"hope and change\" while rivals discussed details of the Iraq War and drug costs. What does AMSCO say about message timing?",
    options: ["Concrete policy details work early; abstract values only matter in the final week", "Abstract appeals to values work early; voters want concrete programs closer to election day", "Timing does not matter, since most voters make up their minds the day they first hear a candidate", "Candidates should never shift their message once a campaign begins"],
    answer: "Abstract appeals to values work early; voters want concrete programs closer to election day",
    explanation: "Early in a campaign, candidates remind voters of core values. As election day nears, voters become receptive to specific programs and how they would improve their lives."
  },

  // =====================================================================
  // TOPIC 5.5 - THIRD-PARTY POLITICS
  // =====================================================================
  {
    id: "ge099", term: "two-party system", area: "parties", topic: "5.5",
    questionType: "definition", difficulty: "easy",
    question: "Since 1860, which statement about the American two-party system is true?",
    options: ["A third party has won the presidency about once every generation", "Third parties have regularly finished second in presidential elections", "No one but a Democrat or Republican has won the presidency", "The Constitution has required exactly two parties since 1787"],
    answer: "No one but a Democrat or Republican has won the presidency",
    explanation: "Lincoln's Republicans were the last party that began as a third party to win the White House. No minor party has even risen to second place since then."
  },
  {
    id: "ge100", term: "third parties", area: "parties", topic: "5.5",
    questionType: "compare", difficulty: "medium",
    question: "According to AMSCO, why do third parties form?",
    options: ["Both major parties chase the center, leaving ideologues unheard", "Federal law requires at least three parties on every presidential ballot", "Major parties invite third parties to split the vote of their opponents", "Third parties receive public funding regardless of how many votes they win"],
    answer: "Both major parties chase the center, leaving ideologues unheard",
    explanation: "Majorities sit at the center, so the two major parties chase it. Citizens with strong views on the left or right, or on one issue, create their own parties."
  },
  {
    id: "ge101", term: "ideological parties", area: "parties", topic: "5.5",
    questionType: "application", difficulty: "medium",
    question: "The Libertarian Party favors unregulated capitalism, abolishing the welfare state, nonintervention abroad, and strong individual rights. AMSCO classifies it as",
    options: ["a splinter party", "an ideological party", "an economic-protest party", "a single-issue party"],
    answer: "an ideological party",
    explanation: "Ideological parties hold a consistent ideology across many issues. The Socialist Party, whose ideas were eventually absorbed into mainstream politics, is the other example."
  },
  {
    id: "ge102", term: "splinter parties", area: "parties", topic: "5.5",
    questionType: "case", difficulty: "medium",
    question: "After losing the 1912 Republican nomination to President Taft, Theodore Roosevelt ran on the Bull Moose ticket. This made the Progressive Party",
    options: ["an ideological party", "a single-issue party", "a splinter party", "an economic-protest party"],
    answer: "a splinter party",
    explanation: "Splinter parties form when a faction breaks away from a major party. Roosevelt won 27.4 percent to Taft's 23.7, splitting the Republican vote and opening the door for Woodrow Wilson."
  },
  {
    id: "ge103", term: "splinter parties", area: "parties", topic: "5.5",
    questionType: "scenario", difficulty: "hard",
    question: "In 1968, segregationist George Wallace broke from the Democrats and ran on the American Independent ticket. What was the main effect, according to AMSCO?",
    options: ["He drew white southern votes from the Democrats, helping elect Richard Nixon", "He won the presidency outright and served one full term as a third-party president", "He drew votes mainly from Nixon, helping elect Hubert Humphrey", "He forced the election into the House, which chose Nixon"],
    answer: "He drew white southern votes from the Democrats, helping elect Richard Nixon",
    explanation: "Wallace split the Democratic vote, which - with Vietnam opposition and Humphrey's undemocratic nomination - helped Nixon win. Splinter parties rarely win but often spoil the outcome for the party they leave."
  },
  {
    id: "ge104", term: "economic-protest parties", area: "parties", topic: "5.5",
    questionType: "definition", difficulty: "medium",
    question: "The Greenback Party and the Populist Party of the late 1800s are examples of",
    options: ["splinter parties", "economic-protest parties", "ideological parties", "single-issue parties"],
    answer: "economic-protest parties",
    explanation: "Economic-protest parties arise in hard times. Farmers built the Populist Party to fight railroads, big banks and corporations; the Greenbacks opposed monopolies."
  },
  {
    id: "ge105", term: "single-issue parties", area: "parties", topic: "5.5",
    questionType: "application", difficulty: "easy",
    question: "The Prohibition Party, founded in 1869 to ban alcohol, is an example of",
    options: ["a splinter party", "a single-issue party", "an ideological party", "a linkage institution"],
    answer: "a single-issue party",
    explanation: "Single-issue parties rise and fall around one cause. AMSCO also places the Green Party, founded around environmental awareness, among protest parties tied to a reform context."
  },
  {
    id: "ge106", term: "spoiler effect", area: "parties", topic: "5.5",
    questionType: "case", difficulty: "medium",
    question: "AMSCO says Green Party candidate Ralph Nader \"allegedly spoiled\" the 2000 election for the Democrats. What does that mean?",
    options: ["He won enough electoral votes in the Northeast to send the election to the House", "He withdrew late and endorsed Bush, swinging the result", "He sued to stop the Florida recount, which ended the race", "His votes, drawn mostly from Gore, likely helped Bush win a very close race"],
    answer: "His votes, drawn mostly from Gore, likely helped Bush win a very close race",
    explanation: "A spoiler draws enough votes from the closest major party to change the outcome. In 2004 Democrats worked to keep Nader off swing-state ballots."
  },
  {
    id: "ge107", term: "third parties", area: "parties", topic: "5.5",
    questionType: "case", difficulty: "hard",
    question: "Ross Perot won nearly 20 percent of the national popular vote in 1992. How many electoral votes did he win, and why?",
    options: ["None, because his support was spread out and he won a plurality in no state", "About 100, because electoral votes are divided in proportion to the popular vote", "Only Maine's and Nebraska's, the two states that split their electors", "Enough to deny anyone a majority and send the race to the House"],
    answer: "None, because his support was spread out and he won a plurality in no state",
    explanation: "Under winner-take-all, a candidate needs to win states. Perot, largely self-funded, campaigned everywhere but led nowhere. No minor-party candidate has won an electoral vote since 1968."
  },
  {
    id: "ge108", term: "single-member districts", area: "parties", topic: "5.5",
    questionType: "compare", difficulty: "medium",
    question: "Why do single-member districts discourage third parties more than proportional representation does?",
    options: ["Single-member districts require candidates to win a majority in a runoff", "Proportional representation bans parties that win less than 20 percent", "Single-member districts are drawn by the two major parties' national committees in Washington", "The plurality winner takes the only seat, so second and third place earn nothing"],
    answer: "The plurality winner takes the only seat, so second and third place earn nothing",
    explanation: "Under proportional representation, a party with 20 percent of the vote gets about 20 percent of the seats. In U.S. districts, finishing anywhere but first wins nothing."
  },
  {
    id: "ge109", term: "single-member districts", area: "parties", topic: "5.5",
    questionType: "scenario", difficulty: "hard",
    question: "A minor party wins 15 percent of the vote in every district in a state but finishes first in none. How many seats does it win under single-member districts, and under proportional representation?",
    options: ["None under single-member districts; about 15 percent of the seats under proportional representation", "About 15 percent under single-member districts; none under proportional representation", "About 15 percent under either system, since votes are what matter", "None under either system, since minor parties cannot hold seats"],
    answer: "None under single-member districts; about 15 percent of the seats under proportional representation",
    explanation: "Single-member districts reward only the plurality winner, so spread-out support wins nothing. Proportional systems translate a vote share into a seat share, which rewards minor parties."
  },
  {
    id: "ge110", term: "ballot access", area: "parties", topic: "5.5",
    questionType: "application", difficulty: "medium",
    question: "Why is ballot access harder for minor-party and independent candidates?",
    options: ["Federal law bars independent candidates from the ballot in presidential years", "Major parties have networks of volunteers to gather signatures", "States require minor parties to win a primary before collecting signatures", "Ballot access depends on endorsements from the DNC or RNC"],
    answer: "Major parties have networks of volunteers to gather signatures",
    explanation: "States usually require a fee and a minimum number of signatures. A Democratic or Republican statewide director can assign signature quotas to every county chair; a Green or Libertarian candidate has a meager network."
  },
  {
    id: "ge111", term: "mixed", area: "parties", topic: "5.5",
    questionType: "compare", difficulty: "medium",
    question: "Which structural barrier to third parties involves money?",
    options: ["Minor parties are forbidden from accepting individual donations", "Only the two major parties may buy television advertising", "Third parties must pay double the filing fee of major parties", "Public funding depends on a party's vote share last time"],
    answer: "Public funding depends on a party's vote share last time",
    explanation: "Campaign finance law ties public funding to past vote shares, so a new party starts behind. Unless a candidate is self-funded like Perot, competing financially is very hard, and the media rarely cover minor candidates."
  },
  {
    id: "ge112", term: "incorporation of third-party agendas", area: "parties", topic: "5.5",
    questionType: "application", difficulty: "medium",
    question: "Socialists promoted women's suffrage and child labor laws, and Ross Perot pushed for a balanced budget. What does AMSCO say happened to such ideas?",
    options: ["Congress banned the parties that proposed them", "They were adopted only after the third parties won the presidency", "Major parties adopted them, sometimes producing lasting reform", "They were forgotten once the third parties lost"],
    answer: "Major parties adopted them, sometimes producing lasting reform",
    explanation: "Absorbing a minor party's popular ideas discourages it from running again but can create positive change. AMSCO calls minor parties the conscience of the nation."
  },
  {
    id: "ge113", term: "incorporation of third-party agendas", area: "parties", topic: "5.5",
    questionType: "scenario", difficulty: "hard",
    question: "A charismatic politician threatens to leave her party and start her own, taking her supporters with her. Based on AMSCO, how is the party most likely to respond?",
    options: ["Expel her immediately so her supporters have no reason to stay", "Adopt some of her ideas to keep her supporters in the tent", "Ask the FEC to deny her new party ballot access", "Ignore her, since splinter parties never affect election results"],
    answer: "Adopt some of her ideas to keep her supporters in the tent",
    explanation: "Parties fear a split that hands victory to the other side. They court a would-be splinter's supporters, and if a split does cost them an election, they add the faction's desires to the platform."
  },
  {
    id: "ge114", term: "winner-take-all voting", area: "parties", topic: "5.5",
    questionType: "definition", difficulty: "medium",
    question: "AMSCO calls which feature perhaps the largest barrier to third-party presidential candidates?",
    options: ["the winner-take-all award of each state's electoral votes", "the constitutional requirement that presidents be natural-born citizens", "the Twenty-second Amendment's two-term limit", "the use of the Australian ballot in every state"],
    answer: "the winner-take-all award of each state's electoral votes",
    explanation: "All states but Maine and Nebraska give every elector to the plurality winner. Minor candidates rarely win a state, so voters feel they are throwing their votes away."
  },
  {
    id: "ge115", term: "swing states", area: "parties", topic: "5.5",
    questionType: "application", difficulty: "medium",
    question: "Why do swing states pose an extra problem for third-party candidates?",
    options: ["Swing states are the only states where minor parties are banned", "Swing states award electors proportionally, which helps major parties", "Major parties pour in resources minor candidates cannot match", "Voters in swing states are required to register with a major party"],
    answer: "Major parties pour in resources minor candidates cannot match",
    explanation: "Battleground states draw the bulk of major-party money and visits. That shifts attention to a few regions where minor candidates are outspent most heavily."
  },
  {
    id: "ge116", term: "mixed", area: "parties", topic: "5.5",
    questionType: "compare", difficulty: "hard",
    question: "Which pairing of a minor party with its type is INCORRECT?",
    options: ["Prohibition Party - splinter party", "Bull Moose (Progressive) Party - splinter party", "Populist Party - economic-protest party", "Libertarian Party - ideological party"],
    answer: "Prohibition Party - splinter party",
    explanation: "The Prohibition Party was a single-issue party built around banning alcohol. The other three pairings are accurate."
  },

  // =====================================================================
  // TOPIC 5.6 - INTEREST GROUPS INFLUENCING POLICY MAKING
  // =====================================================================
  {
    id: "ge117", term: "pluralism", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "medium",
    question: "AMSCO describes pluralism as a multitude of competing views. What benefit does that competition bring, in AMSCO's account?",
    options: ["It spreads political power beyond the elite and powerful", "It ensures that the largest group always wins every policy fight", "It eliminates the need for political parties and elections", "It guarantees that Congress will never reach gridlock"],
    answer: "It spreads political power beyond the elite and powerful",
    explanation: "Competition among many groups ensures distribution of political power to all, not just the elite, and sometimes ends in consensus. Too much of it, though, becomes hyperpluralism."
  },
  {
    id: "ge118", term: "access points", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "medium",
    question: "Madison expected separated powers to check factions. Why has federalism instead encouraged the growth of interest groups?",
    options: ["It requires every bill to be approved by an interest group before passage", "It gives interest groups seats in state legislatures", "It bans lobbying in Washington, pushing groups to the states", "It creates many access points at every level and in every branch"],
    answer: "It creates many access points at every level and in every branch",
    explanation: "With legislatures, agencies and courts at every level, groups can press their case in many places. National groups like the Fraternal Order of Police keep local chapters to lobby mayors and councils too."
  },
  {
    id: "ge119", term: "lobbying", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "easy",
    question: "Lobbying is best defined as",
    options: ["registering new voters before an election", "applying pressure to influence government decisions", "reporting the results of public opinion polls to the news media", "nominating candidates at a party convention"],
    answer: "applying pressure to influence government decisions",
    explanation: "The word comes from the lobby outside the British House of Commons, where citizens could catch lawmakers before a vote. Lobbyists were present at the first U.S. Congress in 1789."
  },
  {
    id: "ge120", term: "lobbying", area: "groups", topic: "5.6",
    questionType: "document", difficulty: "medium",
    question: "Congressman Barney Frank said of lobbyists who mislead lawmakers: \"They know that if they lie, they lose. They will never be allowed to come back to this office.\" What point about lobbying does this support?",
    options: ["Lobbyists routinely lie, so lawmakers should never meet with them", "Lobbying is illegal unless the lobbyist testifies under oath", "Lobbyists depend on long-term credibility, so their information is usually reliable", "Members of Congress are barred from accepting reports from lobbyists"],
    answer: "Lobbyists depend on long-term credibility, so their information is usually reliable",
    explanation: "Lobbyists have agendas, but they want lasting relationships with lawmakers. That is why legislators value their expensive polls and research, and why one staffer said he helps his boss most by playing good lobbyists off each other."
  },
  {
    id: "ge121", term: "hyperpluralism", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "medium",
    question: "When so many interest groups pull in opposite directions that compromise becomes nearly impossible and gridlock results, AMSCO calls it",
    options: ["pluralism", "an issue network", "hyperpluralism", "an iron triangle"],
    answer: "hyperpluralism",
    explanation: "Hyperpluralism is pluralism gone too far. It can also produce a kind of elitism, since groups with more power and resources are likelier to get their way."
  },
  {
    id: "ge122", term: "free-rider problem", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "medium",
    question: "Many more gun owners support the NRA's goals than pay NRA dues. This illustrates",
    options: ["the free-rider problem", "the revolving door", "upper-class bias", "an iron triangle"],
    answer: "the free-rider problem",
    explanation: "Nonmembers enjoy the benefits of the group's work without paying the costs of time and fees, which limits the group's resources. AMSCO makes the same point about the NAACP."
  },
  {
    id: "ge123", term: "free-rider problem", area: "groups", topic: "5.6",
    questionType: "compare", difficulty: "hard",
    question: "Why does the free-rider problem make the uneven playing field among interest groups even worse?",
    options: ["Groups with many free riders are barred from lobbying Congress", "Broad groups lose dues from beneficiaries who never join", "Free riders are counted as members, inflating the group's influence", "The problem affects only corporations, which then lose lobbying power"],
    answer: "Broad groups lose dues from beneficiaries who never join",
    explanation: "A group pushing for a benefit shared by everyone - cleaner air, say - cannot exclude nonpayers. Groups with narrow, concentrated interests face fewer free riders, which helps them outspend broad-based groups."
  },
  {
    id: "ge124", term: "iron triangles", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "medium",
    question: "An iron triangle is a lasting relationship among",
    options: ["the president, the Speaker of the House, and the Chief Justice of the United States", "a candidate, a political party, and a Super PAC", "an interest group, a congressional committee, and a bureaucratic agency", "the national, state, and local levels of a political party"],
    answer: "an interest group, a congressional committee, and a bureaucratic agency",
    explanation: "Each corner benefits: agencies cooperate with the committee that funds them, and committee members listen to groups that reward them with campaign support."
  },
  {
    id: "ge125", term: "iron triangles", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "hard",
    question: "AARP works with the Senate's Special Committee on Aging and the Social Security Administration on policy for retirees. Why does AMSCO call this an iron triangle rather than an issue network?",
    options: ["The three have a stable, long-term relationship that benefits each of them", "The three came together briefly around a single bill and then broke apart once it passed", "The three include groups with sharply opposing views on other issues", "The three are all federal agencies within the executive branch"],
    answer: "The three have a stable, long-term relationship that benefits each of them",
    explanation: "Iron triangles are durable and mutually rewarding. Issue networks are looser coalitions that form around a single issue and dissolve once it is resolved."
  },
  {
    id: "ge126", term: "issue networks", area: "groups", topic: "5.6",
    questionType: "scenario", difficulty: "medium",
    question: "Religious groups and secular civic organizations that disagree sharply on abortion join forces to expand health care for poor children, then go separate ways once the bill passes. This is",
    options: ["an iron triangle", "a splinter party", "an issue network", "a joint fundraising committee"],
    answer: "an issue network",
    explanation: "Issue networks unite groups that share a view on one matter even if they clash on others. Unlike iron triangles, they usually lack long-term relationships."
  },
  {
    id: "ge127", term: "direct lobbying", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "easy",
    question: "AMSCO says the most common activity for interest groups that have access is",
    options: ["filing lawsuits in federal court", "running candidates for office", "organizing mass street protests", "direct lobbying of legislators"],
    answer: "direct lobbying of legislators",
    explanation: "Direct lobbying means meeting lawmakers and officials, monitoring bills, supplying research and helping draft legislation for allies."
  },
  {
    id: "ge128", term: "insider strategies", area: "groups", topic: "5.6",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing correctly matches lobbying strategies to examples?",
    options: ["Insider: a get-out-the-vote drive. Outsider: a private meeting with a committee chair", "Insider: a private meeting with a committee chair. Outsider: a get-out-the-vote drive", "Insider: a protest march. Outsider: drafting a bill for an ally", "Insider: a television ad campaign. Outsider: testifying before a committee"],
    answer: "Insider: a private meeting with a committee chair. Outsider: a get-out-the-vote drive",
    explanation: "Insider strategies quietly persuade decision makers through exclusive access. Outsider strategies are public: lawsuits, demonstrations, advertising and voter mobilization."
  },
  {
    id: "ge129", term: "outsider strategies", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "medium",
    question: "A civil rights group files a lawsuit challenging a state law and organizes a march on the state capitol. These are",
    options: ["insider strategies", "grasstops tactics", "outsider strategies", "examples of bundling"],
    answer: "outsider strategies",
    explanation: "Outsider strategies go public to pressure officials. Groups without the money or access for insider lobbying, especially those tied to social movements, often rely on them."
  },
  {
    id: "ge130", term: "mixed", area: "groups", topic: "5.6",
    questionType: "document", difficulty: "hard",
    question: "Researcher Rogan Kersh found that lobbyists try to change a legislator's position only about 1 percent of the time. What explanation does AMSCO offer?",
    options: ["Federal law forbids lobbyists from discussing pending votes with lawmakers", "Most legislators refuse to meet with any lobbyist at all", "Lobbyists change votes mainly through secret bribes, which Kersh's study could not observe", "Lobbyists mostly work with lawmakers who already agree, and mainly trade information"],
    answer: "Lobbyists mostly work with lawmakers who already agree, and mainly trade information",
    explanation: "Little evidence shows lobbyists buying votes. The legislator's position draws the group, not the other way around, and lobbyists want legislative intelligence as much as lawmakers want their research."
  },
  {
    id: "ge131", term: "501(c)(3)", area: "groups", topic: "5.6",
    questionType: "compare", difficulty: "hard",
    question: "Which comparison of nonprofit categories matches AMSCO?",
    options: ["501(c)(3)s may campaign without limit; 501(c)(4)s may not lobby or campaign at all", "Both may give unlimited money directly to candidates if they disclose their donors", "501(c)(3)s are labor unions and 501(c)(4)s are corporations", "501(c)(3)s may not campaign; 501(c)(4)s may lobby and campaign within limits"],
    answer: "501(c)(3)s may not campaign; 501(c)(4)s may lobby and campaign within limits",
    explanation: "A group's tax classification shapes its political options. Charitable 501(c)(3)s trade political activity for tax-deductible donations; social welfare 501(c)(4)s may lobby and campaign as long as politics is not over half their spending."
  },
  {
    id: "ge132", term: "501(c)(4)", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "medium",
    question: "A social welfare organization wants to lobby Congress and run some campaign ads. Under AMSCO's description, which tax status allows this?",
    options: ["501(c)(3), as long as it registers with the FEC", "501(c)(3), as long as its donors are not given any tax deductions for their gifts", "501(c)(4), as long as politics is not more than half its spending", "Neither, since no tax-exempt group may lobby"],
    answer: "501(c)(4), as long as politics is not more than half its spending",
    explanation: "501(c)(4)s can lobby and campaign within limits. Because they need not always disclose donors, they are a common channel for dark money."
  },
  {
    id: "ge133", term: "endorsement", area: "groups", topic: "5.6",
    questionType: "definition", difficulty: "easy",
    question: "When the Fraternal Order of Police publicly announces its support for a candidate, it is offering",
    options: ["an endorsement", "a revolving door", "a provisional ballot", "a sound bite"],
    answer: "an endorsement",
    explanation: "Endorsements carry a group's credibility to voters. The NRA prints district-specific endorsements on its magazine cover, and groups such as the ADA and ACU publish ratings of lawmakers' votes."
  },
  {
    id: "ge134", term: "grassroots lobbying", area: "groups", topic: "5.6",
    questionType: "case", difficulty: "medium",
    question: "In 1982, the American Banking Association had banks put flyers in customers' statements urging them to oppose a tax-withholding bill, generating 22 million messages to Congress. This is an example of",
    options: ["grasstops lobbying", "grassroots lobbying", "direct lobbying", "an iron triangle"],
    answer: "grassroots lobbying",
    explanation: "Mobilizing huge numbers of ordinary people is grassroots lobbying. The Washington Post called it the \"hydrogen bomb of modern day lobbying,\" and the once-popular bill was crushed."
  },
  {
    id: "ge135", term: "grassroots lobbying", area: "groups", topic: "5.6",
    questionType: "scenario", difficulty: "hard",
    question: "During the 1990 Clean Air debate, automakers mobilized senior and disability groups by arguing that smaller cars would hurt child safety and limit mobility. What technique did they use?",
    options: ["Bundling contributions from auto workers to members of Congress", "Filing amicus briefs asking the Court to strike down the bill", "Using the revolving door to hire former EPA officials", "Reframing the bill as a threat to children and the disabled"],
    answer: "Reframing the bill as a threat to children and the disabled",
    explanation: "Reframing turned what looked like an anti-environment vote into a vote for children and disabled Americans. Grassroots campaigns often succeed by changing who appears to be on each side."
  },
  {
    id: "ge136", term: "grasstops", area: "groups", topic: "5.6",
    questionType: "compare", difficulty: "medium",
    question: "How does grasstops lobbying differ from grassroots lobbying?",
    options: ["Grasstops mobilizes large numbers of people; grassroots targets a few opinion leaders", "Grasstops is used only by labor unions; grassroots only by corporations", "Grasstops targets a few well-connected opinion leaders; grassroots mobilizes large numbers of people", "Grasstops is lobbying of state legislators; grassroots is lobbying of Congress"],
    answer: "Grasstops targets a few well-connected opinion leaders; grassroots mobilizes large numbers of people",
    explanation: "Grasstops lobbyists may pay hundreds of dollars to get a community leader to contact a lawmaker. Cherry-picked grasstops opinion can create fake \"Astroturf\" support."
  },
  {
    id: "ge137", term: "grasstops", area: "groups", topic: "5.6",
    questionType: "application", difficulty: "hard",
    question: "Critics call some grasstops campaigns \"Astroturf.\" Why?",
    options: ["They target only voters who live in suburban neighborhoods", "They fake broad public concern for a powerful group", "They depend on outdoor rallies held in sports stadiums", "They are run entirely by volunteers with no paid staff"],
    answer: "They fake broad public concern for a powerful group",
    explanation: "Astroturf is fake grass: a deceptive tactic that cherry-picks opinions to make an issue look popular when a well-funded group is behind it."
  },

  // =====================================================================
  // TOPIC 5.7 - GROUPS INFLUENCING POLICY OUTCOMES
  // =====================================================================
  {
    id: "ge138", term: "trade associations", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "easy",
    question: "An interest group made up of businesses within one specific industry is called",
    options: ["a trade association", "a professional association", "a public interest group", "an intergovernmental lobby"],
    answer: "a trade association",
    explanation: "Trade associations grew from about 800 in 1914 to more than 90,000 by 2010. The broader U.S. Chamber of Commerce, founded in 1912, represents business in general and has long led all groups in lobbying spending."
  },
  {
    id: "ge139", term: "mixed", area: "groups", topic: "5.7",
    questionType: "compare", difficulty: "medium",
    question: "How does AMSCO describe the growth of labor unions as interest groups?",
    options: ["Membership has risen steadily since 1886 and is now at an all-time high", "Unions never engaged in politics, relying only on strikes", "Membership peaked in the 1950s, then fell with manufacturing", "Unions were outlawed by the Taft-Hartley Act and disappeared"],
    answer: "Membership peaked in the 1950s, then fell with manufacturing",
    explanation: "The AFL (1886) merged with the CIO in 1955; membership peaked in 1954 at about 28 percent of households. Unions turned to teachers, police and firefighters as factory jobs declined; today about 7 percent of workers belong."
  },
  {
    id: "ge140", term: "Sixteenth Amendment", area: "groups", topic: "5.7",
    questionType: "compare", difficulty: "hard",
    question: "AMSCO links three Progressive Era amendments to interest group growth. Which pairing is correct?",
    options: ["Sixteenth: women won the vote. Seventeenth: Congress gained power to tax incomes", "Sixteenth: direct election of senators. Seventeenth: prohibition of alcohol", "Sixteenth: an income tax. Seventeenth: senators answerable to all voters", "Sixteenth: poll taxes were banned. Seventeenth: the voting age fell to 18"],
    answer: "Sixteenth: an income tax. Seventeenth: senators answerable to all voters",
    explanation: "The Sixteenth (1913) allowed an income tax; the Seventeenth (1913) made senators popularly elected; the Nineteenth (1920) doubled the potential electorate, and civic-minded women raised humanitarian concerns."
  },
  {
    id: "ge141", term: "Nineteenth Amendment", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "medium",
    question: "According to AMSCO, how did the Nineteenth Amendment contribute to interest group activity?",
    options: ["Newly enfranchised women drew attention to urban decay, child labor, and alcoholism", "It required every interest group to have equal numbers of male and female members", "It barred women from forming political organizations separate from parties", "It created the League of Women Voters as a federal agency"],
    answer: "Newly enfranchised women drew attention to urban decay, child labor, and alcoholism",
    explanation: "Doubling the potential electorate brought new voices into politics. Women's groups like the League of Women Voters, founded in 1920, worked for good government and reform."
  },
  {
    id: "ge142", term: "Seventeenth Amendment", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "medium",
    question: "Why might the Seventeenth Amendment have increased the influence of broad interest groups on senators?",
    options: ["Senators were now required to register as lobbyists with the Senate before taking office", "It gave interest groups the power to nominate Senate candidates", "It moved Senate elections to odd-numbered years with lower turnout", "Senators chosen by voters had to consider the views of all voters, not just elites"],
    answer: "Senators chosen by voters had to consider the views of all voters, not just elites",
    explanation: "Before 1913, state legislators and party caucuses picked senators. Direct election made senators answerable to the public - and to the groups that could mobilize it."
  },
  {
    id: "ge143", term: "mixed", area: "groups", topic: "5.7",
    questionType: "case", difficulty: "medium",
    question: "Rachel Carson's Silent Spring (1962) and the 1969 Cuyahoga River fire helped fuel which movement and outcome?",
    options: ["the consumer movement, leading to required seat belts in 1966", "the civil rights movement, leading to the Voting Rights Act", "the environmental movement, leading to the EPA in 1970", "the women's movement, leading to Title IX in 1972"],
    answer: "the environmental movement, leading to the EPA in 1970",
    explanation: "Environmental groups such as the Sierra Club quadrupled their membership. Earth Day began in 1970, and the 1980 Superfund law taxed chemical companies to clean up sites like Love Canal."
  },
  {
    id: "ge144", term: "mixed", area: "groups", topic: "5.7",
    questionType: "case", difficulty: "hard",
    question: "Ralph Nader's Unsafe at Any Speed (1965) and General Motors' attempt to discredit him led to which result?",
    options: ["GM was barred from lobbying Congress for ten years", "Nader was elected president as a consumer-rights candidate", "The Supreme Court struck down federal regulation of automobiles", "Congress required seat belts, and consumer activism grew"],
    answer: "Congress required seat belts, and consumer activism grew",
    explanation: "When GM's use of private detectives came to light, its president apologized before Congress, and the 1966 National Traffic and Motor Vehicle Safety Act followed. Nader later founded Public Citizen."
  },
  {
    id: "ge145", term: "intergovernmental lobby", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "medium",
    question: "The National Governors Association and the U.S. Conference of Mayors belong to",
    options: ["the intergovernmental lobby", "the professional associations", "the trade associations", "the single-issue groups"],
    answer: "the intergovernmental lobby",
    explanation: "Governments lobby government. The federal grants system and marble-cake federalism give governors, mayors and their employees a keen interest in federal funding and rules."
  },
  {
    id: "ge146", term: "professional associations", area: "groups", topic: "5.7",
    questionType: "compare", difficulty: "medium",
    question: "How do professional associations differ from traditional labor unions, according to AMSCO?",
    options: ["They typically represent white-collar professions, such as doctors and lawyers", "They are banned from lobbying Congress and may only advise their own members on the law", "They represent tradesmen such as pipefitters and carpenters", "They are organized by government agencies rather than by members"],
    answer: "They typically represent white-collar professions, such as doctors and lawyers",
    explanation: "The AMA and the ABA are classic examples. The AMA endorsed the 2010 Affordable Care Act; the ABA rates judicial nominees and testifies on crime bills."
  },
  {
    id: "ge147", term: "think tanks", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "medium",
    question: "Research institutions such as the Heritage Foundation and the Center for American Progress, which often pursue ideological goals, are called",
    options: ["issue networks", "trade associations", "think tanks", "news bureaus"],
    answer: "think tanks",
    explanation: "Think tanks produce research and testimony. Some, like New America, claim independence from funders; ideological ones produce analysis likely to carry a bias."
  },
  {
    id: "ge148", term: "purposive incentives", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "easy",
    question: "A donor joins an environmental group mainly because she feels good knowing her money helps future generations. This is",
    options: ["a solidary incentive", "a material incentive", "a free-rider benefit", "a purposive incentive"],
    answer: "a purposive incentive",
    explanation: "Purposive incentives offer philosophical satisfaction from contributing to a worthy cause."
  },
  {
    id: "ge149", term: "solidary incentives", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "medium",
    question: "A member says what she likes most about her group is the monthly meetings with people who share her views. That is",
    options: ["a purposive incentive", "a material incentive", "a solidary incentive", "an upper-class bias"],
    answer: "a solidary incentive",
    explanation: "Solidary incentives let like-minded people gather - at meetings, dinners, conventions and citizen actions."
  },
  {
    id: "ge150", term: "material incentives", area: "groups", topic: "5.7",
    questionType: "compare", difficulty: "hard",
    question: "AARP offers travel discounts and a magazine, while the NRA offers insurance, discounts, and American Rifleman. Both are relying mainly on",
    options: ["purposive incentives", "solidary incentives", "the revolving door", "material incentives"],
    answer: "material incentives",
    explanation: "Tangible perks help groups overcome the free-rider problem. AARP, open to anyone over 50 for a small fee, has the largest membership of any U.S. interest group."
  },
  {
    id: "ge151", term: "upper-class bias", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "medium",
    question: "Why do critics say interest group membership has an upper-class bias?",
    options: ["Membership dues are set by federal law at levels that only the wealthiest Americans can afford", "Interest groups are legally barred from recruiting working-class members", "Members earn more and are more educated than average, so policy may favor higher classes", "Only corporations, not individuals, may join interest groups"],
    answer: "Members earn more and are more educated than average, so policy may favor higher classes",
    explanation: "One study found the average member earns $17,000 more than the national average, and 43 percent hold advanced degrees - even though dues are usually modest."
  },
  {
    id: "ge152", term: "public interest groups", area: "groups", topic: "5.7",
    questionType: "case", difficulty: "medium",
    question: "John Gardner founded Common Cause in 1970, declaring, \"Everybody's organized but the people.\" Common Cause is an example of",
    options: ["a trade association", "an intergovernmental lobby", "a public interest group", "a connected PAC"],
    answer: "a public interest group",
    explanation: "Public interest groups aim to improve life or government for the masses. Common Cause pushed for the Twenty-sixth Amendment, campaign finance laws, McCain-Feingold and the 2007 lobbying reforms."
  },
  {
    id: "ge153", term: "single-issue groups", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "medium",
    question: "AMSCO calls the National Rifle Association the group most associated with",
    options: ["public interest lobbying", "intergovernmental lobbying", "professional associations", "single-issue lobbying"],
    answer: "single-issue lobbying",
    explanation: "Single-issue groups focus on one narrow topic. The NRA grew from a marksmen's club into what Fortune once called the most powerful lobby in America, heavily favoring Republican candidates."
  },
  {
    id: "ge154", term: "ideological groups", area: "groups", topic: "5.7",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing of ideological interest groups is accurate?",
    options: ["Liberal: the Christian Coalition. Conservative: the NAACP and NOW", "Liberal: NAACP and NOW. Conservative: the Christian Coalition", "Liberal: the Chamber of Commerce. Conservative: the AFL-CIO", "Liberal: the Heritage Foundation. Conservative: the ACLU"],
    answer: "Liberal: NAACP and NOW. Conservative: the Christian Coalition",
    explanation: "Ideological groups form around a political philosophy. The ACLU, a watchdog for free speech and fair trials, has joined landmark cases from Engel v. Vitale to Lawrence v. Texas."
  },
  {
    id: "ge155", term: "interest group pressure on parties", area: "groups", topic: "5.7",
    questionType: "case", difficulty: "hard",
    question: "The Republican platform endorsed the Equal Rights Amendment as early as 1940, but by 1980 it took no position. What does AMSCO credit with the change?",
    options: ["The Supreme Court ruled the ERA unconstitutional in 1979", "NOW endorsed a Republican nominee, splitting the party", "Phyllis Schlafly's STOP ERA movement", "Congress repealed the ERA before the states could ratify it"],
    answer: "Phyllis Schlafly's STOP ERA movement",
    explanation: "STOP ERA argued the amendment would harm women; with allies it halted ratification three states short and pulled the GOP right. The Tea Party did something similar after 2010."
  },
  {
    id: "ge156", term: "interest group pressure on parties", area: "groups", topic: "5.7",
    questionType: "application", difficulty: "medium",
    question: "EMILY's List, founded in 1985, works to elect Democratic women. Its name stands for \"Early Money Is Like Yeast,\" which means",
    options: ["candidates should save their money and spend all of it in the final week", "small donors matter more than large ones", "donations given early in a campaign help attract more money later", "campaign funds should be returned if a candidate loses"],
    answer: "donations given early in a campaign help attract more money later",
    explanation: "Early money makes a campaign \"rise.\" EMILY's List's first victory was Senator Barbara Mikulski. Its ties to the Democrats, like NOW's 1984 endorsement of Mondale, shaped the party's stand on women's issues."
  },
  {
    id: "ge157", term: "bundling", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "medium",
    question: "Collecting contributions from many donors and delivering them together to a candidate is called",
    options: ["soft money", "bundling", "a dark ad", "grasstops lobbying"],
    answer: "bundling",
    explanation: "The 2007 lobbying law requires lobbyists to report bundles that exceed $15,000 in any six-month period, so the influence that comes with a big delivery is disclosed."
  },
  {
    id: "ge158", term: "Honest Leadership and Open Government Act", area: "groups", topic: "5.7",
    questionType: "process", difficulty: "hard",
    question: "Which sequence correctly links a scandal to a reform?",
    options: ["The Honest Leadership and Open Government Act of 2007, then the Credit Mobilier scandal", "Jack Abramoff's guilty plea in 2006, then the Honest Leadership and Open Government Act of 2007", "The Watergate burglary, then the Honest Leadership and Open Government Act of 1946", "The Federal Regulation of Lobbying Act, then Abramoff's lobbying for tribal casinos in the 1940s"],
    answer: "Jack Abramoff's guilty plea in 2006, then the Honest Leadership and Open Government Act of 2007",
    explanation: "After Abramoff and Representative Duke Cunningham were convicted, Congress banned lobbyist gifts to members and staff, restricted travel, required quarterly reports, disclosed bundling, and added civil and criminal penalties."
  },
  {
    id: "ge159", term: "revolving door", area: "groups", topic: "5.7",
    questionType: "definition", difficulty: "medium",
    question: "A senator retires and soon becomes a highly paid lobbyist for an industry he used to regulate. This is an example of",
    options: ["an issue network", "a splinter party", "the revolving door", "the coattail effect"],
    answer: "the revolving door",
    explanation: "Former officials already have influential relationships. One study found half the senators and 42 percent of House members who left office from 1998 to 2004 became lobbyists - a loophole in the 2007 reforms."
  },
  {
    id: "ge160", term: "United States v. Harriss", area: "groups", topic: "5.7",
    questionType: "case", difficulty: "hard",
    question: "Why can't Congress simply ban interest groups, according to AMSCO?",
    options: ["The First Amendment protects the right to lobby, as Harriss affirmed", "Interest groups are protected by the Tenth Amendment as state institutions", "Federalist No. 10 is binding law that requires the government to welcome factions", "The Supreme Court ruled in Citizens United that lobbyists may not be regulated"],
    answer: "The First Amendment protects the right to lobby, as Harriss affirmed",
    explanation: "Congress can regulate lobbying - Harriss upheld registration requirements - but it cannot silence groups. Madison's answer to faction was to control its effects, not eliminate liberty."
  },

  // =====================================================================
  // TOPIC 5.8 - ELECTING A PRESIDENT
  // =====================================================================
  {
    id: "ge161", term: "invisible primary", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "medium",
    question: "Before any state votes, would-be presidential candidates compete for donors, media attention, and poll standing. This stage is called",
    options: ["Super Tuesday", "the invisible primary", "the general election", "front-loading"],
    answer: "the invisible primary",
    explanation: "Also called the money or media primary, it starts years ahead as candidates tour the country, appear on TV and often write a memoir laying out their philosophy."
  },
  {
    id: "ge162", term: "incumbent advantage phenomenon", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "medium",
    question: "Which is an electoral advantage of an incumbent president, according to AMSCO?",
    options: ["Being exempt from campaign finance disclosure", "Automatically appearing on every primary ballot unopposed", "Using the bully pulpit and an established donor network", "Having electoral votes awarded before election day"],
    answer: "Using the bully pulpit and an established donor network",
    explanation: "Incumbents are well known, have a record, command the bully pulpit, have proven they can win, and already have donors and staff. AMSCO puts presidential reelection rates around 80 percent."
  },
  {
    id: "ge163", term: "primary election", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "easy",
    question: "When citizens vote in a presidential primary, they are technically choosing",
    options: ["the members of the Electoral College for their state", "their party's platform committee", "delegates to the party's national convention", "the next vice president"],
    answer: "delegates to the party's national convention",
    explanation: "Primary voters advise delegates whom to nominate. Both parties require a majority of delegates at the convention, so candidates must win enough contests from January into summer."
  },
  {
    id: "ge164", term: "closed primary", area: "elections", topic: "5.8",
    questionType: "compare", difficulty: "medium",
    question: "How does a closed primary differ from an open primary?",
    options: ["Closed lets voters pick candidates from several parties; open restricts them to one party", "Closed requires declaring a party in advance; open lets voters choose a party's ballot on election day", "Closed is held only for Senate races; open only for House races", "Closed is decided by party leaders; open is decided by voters"],
    answer: "Closed requires declaring a party in advance; open lets voters choose a party's ballot on election day",
    explanation: "Closed primaries were long standard. About half the states now use open primaries, where poll workers hand voters the ballot of the party they choose that day."
  },
  {
    id: "ge165", term: "open primary", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "easy",
    question: "An independent voter walks into her polling place, asks for a Republican ballot, and votes in that party's primary without having registered as a Republican. Her state uses",
    options: ["a closed primary", "an open primary", "a caucus", "a general election"],
    answer: "an open primary",
    explanation: "In an open primary, affiliation is declared on election day. In a closed primary she would have had to register with the party in advance."
  },
  {
    id: "ge166", term: "blanket primary", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "hard",
    question: "Which description fits the blanket primary?",
    options: ["Voters must register with a party at least 30 days before voting", "Party members meet in public and vote by standing in groups", "Only the top candidate from each party advances to a runoff", "Voters can mix parties across offices on one ballot"],
    answer: "Voters can mix parties across offices on one ballot",
    explanation: "The blanket primary, the rarest type, lets voters split their ticket in the primary. California moved to a nonpartisan top-two \"jungle\" primary in 2010, where the top two vote-getters advance regardless of party."
  },
  {
    id: "ge167", term: "split ticket", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "easy",
    question: "A voter chooses a Republican for governor and a Democrat for senator on the same ballot. She has",
    options: ["voted a party-line ballot", "cast a provisional ballot", "joined a voting bloc", "voted a split ticket"],
    answer: "voted a split ticket",
    explanation: "Ticket splitting grew with party dealignment and helps produce divided government."
  },
  {
    id: "ge168", term: "caucuses", area: "elections", topic: "5.8",
    questionType: "compare", difficulty: "hard",
    question: "Why do caucuses tend to favor more ideological candidates than primaries do?",
    options: ["Caucuses are open to voters from any party, who choose the most extreme candidate", "Their time demands and public voting attract the most dedicated, often more extreme, party members", "Caucus results are decided by party leaders rather than members", "Caucuses use proportional representation, which rewards minor parties"],
    answer: "Their time demands and public voting attract the most dedicated, often more extreme, party members",
    explanation: "A two-hour, public meeting is hard for workers and uncomfortable for some, so turnout skews toward strong partisans. Iowa's 2020 caucus reporting fiasco led some to call for a primary instead."
  },
  {
    id: "ge169", term: "front-loading", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "medium",
    question: "States moving their primaries and caucuses earlier and earlier on the calendar is called",
    options: ["front-loading", "the invisible primary", "the coattail effect", "dealignment"],
    answer: "front-loading",
    explanation: "Early states get outsized attention and tourism dollars. Iowa and New Hampshire have leapfrogged others to stay first and second, with national party help."
  },
  {
    id: "ge170", term: "front-loading", area: "elections", topic: "5.8",
    questionType: "scenario", difficulty: "hard",
    question: "Bill Clinton finished second in New Hampshire in 1992 yet called himself \"The Comeback Kid,\" and the headlines made it look like a win. What does this show about early contests?",
    options: ["Second place in New Hampshire automatically wins the nomination", "Candidates must win both Iowa and New Hampshire to be nominated", "New Hampshire awards all of its delegates to the runner-up", "Their influence comes as much from media expectations as from delegate counts"],
    answer: "Their influence comes as much from media expectations as from delegate counts",
    explanation: "Early states shape momentum and coverage far beyond their small delegate totals. Candidates frame election-night speeches to look like front-runners."
  },
  {
    id: "ge171", term: "Super Tuesday", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "easy",
    question: "The day when many states hold primaries at once, often narrowing the field to one front-runner, is called",
    options: ["Election Day", "Labor Day", "the invisible primary", "Super Tuesday"],
    answer: "Super Tuesday",
    explanation: "After Iowa, New Hampshire and South Carolina, Super Tuesday typically shows which candidates have the broad support to continue."
  },
  {
    id: "ge172", term: "proportional system", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "medium",
    question: "Candidate A wins 60 percent and Candidate B 40 percent of a state's primary vote, and the state sends delegates in the same ratio. The state uses",
    options: ["a winner-take-all system", "a blanket primary", "a proportional system", "superdelegates"],
    answer: "a proportional system",
    explanation: "States award primary delegates in different ways: by congressional district, winner-take-all statewide, or proportionally, and the parties tweak the rules every cycle."
  },
  {
    id: "ge173", term: "general elections", area: "elections", topic: "5.8",
    questionType: "process", difficulty: "medium",
    question: "Which sequence best describes a presidential campaign after the nominations are settled?",
    options: ["After Labor Day: debates, swing-state campaigning, then the November vote", "Nominees debate in January, campaign in Iowa, and are chosen at the convention", "The Electoral College meets after Labor Day, then candidates campaign in swing states", "Candidates campaign equally in all 50 states, skipping debates, until the House decides"],
    answer: "After Labor Day: debates, swing-state campaigning, then the November vote",
    explanation: "The general election season kicks into high gear after Labor Day, with usually three presidential debates and one vice presidential debate, newspaper endorsements, and resources concentrated in swing states."
  },
  {
    id: "ge174", term: "swing states", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "medium",
    question: "A campaign manager with a limited TV budget will spend most of it in",
    options: ["states her candidate is certain to win", "states her candidate is certain to lose", "the states with the smallest populations and fewest electors", "swing states whose results shift between parties"],
    answer: "swing states whose results shift between parties",
    explanation: "Candidates raise money everywhere but campaign and advertise where the outcome is in doubt. Red and blue states that reliably vote one way see far less attention."
  },
  {
    id: "ge175", term: "Electoral College", area: "elections", topic: "5.8",
    questionType: "process", difficulty: "medium",
    question: "How is the total of 538 electoral votes calculated?",
    options: ["One for each state plus one for every million residents", "435 for House seats, 100 for Senate seats, and 3 for Washington, DC", "Two for each state plus 438 divided among the states by population", "435 for House seats plus 103 assigned by Congress after each election"],
    answer: "435 for House seats, 100 for Senate seats, and 3 for Washington, DC",
    explanation: "Each state gets electors equal to its members of Congress; the Twenty-third Amendment adds three for DC. A candidate needs 270, a simple majority."
  },
  {
    id: "ge176", term: "Electoral College", area: "elections", topic: "5.8",
    questionType: "compare", difficulty: "hard",
    question: "Which is a drawback of the Electoral College, as AMSCO presents it?",
    options: ["Candidates must campaign in many states, not just the most populous", "States keep their importance in electing the president", "It tends to produce a consensus president with broad support", "A candidate can win the popular vote and lose the electoral vote"],
    answer: "A candidate can win the popular vote and lose the electoral vote",
    explanation: "The other three are benefits AMSCO lists. Drawbacks also include higher per-capita weight for small states and winner-take-all discouraging the runner-up's voters. Five presidents have won without the popular vote."
  },
  {
    id: "ge177", term: "contingent election", area: "elections", topic: "5.8",
    questionType: "process", difficulty: "hard",
    question: "If no presidential candidate wins a majority of electoral votes, what happens?",
    options: ["The Senate picks from the top two, and the House picks the vice president", "The House picks from the top three, one vote per state; the Senate picks the VP", "The candidate with the most popular votes becomes president automatically", "A national runoff election is held between the top two candidates within 30 days"],
    answer: "The House picks from the top three, one vote per state; the Senate picks the VP",
    explanation: "Each state delegation casts one vote; 26 states are needed to win. The Twelfth Amendment (1804) had already separated electors' votes for president and vice president."
  },
  {
    id: "ge178", term: "plurality", area: "elections", topic: "5.8",
    questionType: "definition", difficulty: "medium",
    question: "In a three-way race, a candidate wins 45 percent of the vote and takes the office. She won a",
    options: ["majority but not a plurality", "plurality but not a majority", "supermajority", "proportional share"],
    answer: "plurality but not a majority",
    explanation: "A plurality is the most votes, even if less than half. Most states give all their electors to the plurality winner of their popular vote."
  },
  {
    id: "ge179", term: "winner-take-all system", area: "elections", topic: "5.8",
    questionType: "compare", difficulty: "medium",
    question: "Which statement about how states award electoral votes is accurate?",
    options: ["Every state divides its electors in proportion to the popular vote", "Electors in every state may vote for anyone they choose", "States award electors based on the national popular vote", "All but Maine and Nebraska give every elector to the statewide plurality winner"],
    answer: "All but Maine and Nebraska give every elector to the statewide plurality winner",
    explanation: "Maine and Nebraska award some electors by congressional district. Elsewhere, the plurality winner takes all, so the result is usually known on election night."
  },
  {
    id: "ge180", term: "Twenty-third Amendment", area: "elections", topic: "5.8",
    questionType: "application", difficulty: "easy",
    question: "Without the Twenty-third Amendment, how many electoral votes would there be in total?",
    options: ["535", "538", "435", "100"],
    answer: "535",
    explanation: "The Twenty-third Amendment gave Washington, DC, three electors, raising the total from 535 (House plus Senate) to 538."
  },

  // =====================================================================
  // TOPIC 5.9 - CONGRESSIONAL ELECTIONS
  // =====================================================================
  {
    id: "ge181", term: "midterm elections", area: "elections", topic: "5.9",
    questionType: "compare", difficulty: "medium",
    question: "What usually happens to the president's party in midterm elections, according to AMSCO?",
    options: ["It gains seats, because voters reward the party in power", "It neither gains nor loses seats, since midterm turnout is too low to matter", "It loses the presidency, which is also on the midterm ballot", "It loses seats in Congress, especially in a president's second term"],
    answer: "It loses seats in Congress, especially in a president's second term",
    explanation: "In five recent midterms the president's party lost an average of 26.4 House and 3.6 Senate seats. In 2018 Democrats gained 41 House seats and took the majority."
  },
  {
    id: "ge182", term: "congressional incumbency", area: "elections", topic: "5.9",
    questionType: "application", difficulty: "medium",
    question: "Which statement about congressional incumbents matches AMSCO?",
    options: ["House incumbents lose about half of their reelection races in a typical year", "Senators win reelection more reliably than House members", "House incumbents win reelection more than 90 percent of the time", "Incumbents receive less PAC money than their challengers"],
    answer: "House incumbents win reelection more than 90 percent of the time",
    explanation: "Name recognition, money, PAC support, party help and constituent service make incumbents hard to beat. Nine of ten voters recognize their House member's name; fewer than six of ten recognize the challenger's."
  },
  {
    id: "ge183", term: "political action committees", area: "elections", topic: "5.9",
    questionType: "definition", difficulty: "medium",
    question: "Why do political action committees give far more to incumbents than to challengers?",
    options: ["Federal law forbids PACs from giving to challengers", "Challengers usually refuse PAC money in order to look independent of special interests", "PACs are created by the incumbents themselves", "Incumbents are likelier to win and already hold power over policy"],
    answer: "Incumbents are likelier to win and already hold power over policy",
    explanation: "PACs give about $12 to incumbents for every $1 to challengers. House incumbents get about 39 percent of their receipts from PACs, challengers only 9 percent."
  },
  {
    id: "ge184", term: "coattail effect", area: "elections", topic: "5.9",
    questionType: "definition", difficulty: "easy",
    question: "A popular presidential candidate wins in a landslide, and many members of his party win House seats on the same ballot. This is",
    options: ["the bandwagon effect", "divided government", "the coattail effect", "the revolving door"],
    answer: "the coattail effect",
    explanation: "Down-ballot candidates can ride a strong presidential candidate's popularity. The effect cannot help in midterms, when no presidential race is on the ballot."
  },
  {
    id: "ge185", term: "safe seats", area: "elections", topic: "5.9",
    questionType: "scenario", difficulty: "hard",
    question: "In 2016, fewer than 10 percent of House races were decided by 10 points or less. According to AMSCO, what effect do so many safe, gerrymandered districts have?",
    options: ["Incumbents become more responsive to voters of the other party", "General-election turnout rises because every race is close", "Minor parties win more seats because the two major parties split the vote in each district", "Real competition moves to the primary, where candidates try to look more partisan"],
    answer: "Real competition moves to the primary, where candidates try to look more partisan",
    explanation: "One-party districts dampen general-election competition. Members fear primary challengers from their ideological flank more than the other party, which pulls them toward the extremes."
  },
  {
    id: "ge186", term: "mixed", area: "elections", topic: "5.9",
    questionType: "compare", difficulty: "hard",
    question: "Which comparison of presidential and congressional elections is accurate?",
    options: ["Presidents seeking reelection win more reliably than House incumbents", "House incumbents win more reliably than presidents seeking reelection", "Senate incumbents win more reliably than House incumbents", "Congressional elections draw more voters than presidential elections"],
    answer: "House incumbents win more reliably than presidents seeking reelection",
    explanation: "AMSCO puts presidential reelection near 80 percent and House incumbents above 90 percent. Senators also have an advantage, but a smaller one, since they face statewide electorates and better-funded challengers."
  },

  // =====================================================================
  // TOPIC 5.10 - MODERN CAMPAIGNS
  // =====================================================================
  {
    id: "ge187", term: "campaign organization", area: "campaigns", topic: "5.10",
    questionType: "definition", difficulty: "easy",
    question: "Who in a campaign committee has the legal responsibility to report donations and expenses to the Federal Election Commission?",
    options: ["the campaign treasurer", "the candidate's pollster", "the party's national chair", "the communications director"],
    answer: "the campaign treasurer",
    explanation: "Every campaign files with the appropriate government office. The officially listed treasurer must report donations, expenses, income and receipts to the FEC or state authority."
  },
  {
    id: "ge188", term: "campaign organization", area: "campaigns", topic: "5.10",
    questionType: "application", difficulty: "medium",
    question: "When a party sees a competitive primary between two strong candidates, what does it usually do, according to AMSCO?",
    options: ["Stay out and let voters decide, though it sometimes endorses a clear favorite", "Pick the more moderate candidate and cancel the primary", "Split its donor lists evenly between the two candidates", "Require both candidates to drop out in favor of a third choice"],
    answer: "Stay out and let voters decide, though it sometimes endorses a clear favorite",
    explanation: "Party support is a game changer - it brings data, email lists, donors and shared ad costs - so parties usually stay neutral in contested primaries but put resources behind incumbents, the safer bet."
  },
  {
    id: "ge189", term: "527 organization", area: "campaigns", topic: "5.10",
    questionType: "definition", difficulty: "hard",
    question: "A tax-exempt group that may raise unlimited money from individuals, corporations, and unions to influence policy or elections is called",
    options: ["a connected PAC", "a 527 organization", "a Hill committee", "a joint fundraising committee"],
    answer: "a 527 organization",
    explanation: "527s are among the outside groups that can assist or derail a candidate. Connected PACs, by contrast, may collect only from members and give within strict limits."
  },
  {
    id: "ge190", term: "war chest", area: "campaigns", topic: "5.10",
    questionType: "application", difficulty: "medium",
    question: "Why does AMSCO say the campaign for money begins long before the campaign for votes?",
    options: ["Federal law bans fundraising during the final six months of a campaign", "Donors may give only during the year before a candidate declares", "Early money proves viability and builds a needed war chest", "Early money is exempt from contribution limits"],
    answer: "Early money proves viability and builds a needed war chest",
    explanation: "Fundraising lets candidates test their chances. House candidates spend about a quarter of their schedules calling donors and holding fundraisers; an average House race costs more than $1 million."
  },
  {
    id: "ge191", term: "campaign strategy", area: "campaigns", topic: "5.10",
    questionType: "process", difficulty: "medium",
    question: "AMSCO describes a typical campaign as unfolding in three segments. In what order?",
    options: ["attack, issues, biography", "biography, issues, attack", "issues, attack, biography", "biography, attack, issues"],
    answer: "biography, issues, attack",
    explanation: "Candidates first tell their story, then debate issues as voters shop, and later - often out of desperation - attack, using opposition research on an opponent's record, quotes and donors."
  },
  {
    id: "ge192", term: "campaign strategy", area: "campaigns", topic: "5.10",
    questionType: "application", difficulty: "medium",
    question: "Campaign aides comb through the Congressional Record, old interviews, and an opponent's donor list looking for damaging material. This is",
    options: ["a tracking poll", "opposition research", "microtargeting", "a focus group"],
    answer: "opposition research",
    explanation: "Opposition research supplies the attack phase: missteps, unpopular past positions, special-interest or out-of-state donations."
  },
  {
    id: "ge193", term: "campaign debates", area: "campaigns", topic: "5.10",
    questionType: "compare", difficulty: "hard",
    question: "Why do incumbents and front-runners often try to avoid debates?",
    options: ["They have little to gain and much to lose", "Federal law forbids incumbents from debating challengers", "Debates are watched mainly by the incumbent's own supporters", "Debates count against a campaign's spending limit"],
    answer: "They have little to gain and much to lose",
    explanation: "Debates are risky: one gaffe can hurt. Appearing beside an underdog gives the challenger stature, so incumbents sometimes refuse to take part."
  },
  {
    id: "ge194", term: "campaign debates", area: "campaigns", topic: "5.10",
    questionType: "case", difficulty: "medium",
    question: "In the first televised presidential debate in 1960, viewers tended to think Kennedy won, while radio listeners favored Nixon. What lesson does AMSCO draw?",
    options: ["Radio audiences are more partisan and more loyal than television audiences", "A candidate's appearance on camera can influence voters more than words", "Debates have no measurable effect on election results", "Television coverage always favors the incumbent party"],
    answer: "A candidate's appearance on camera can influence voters more than words",
    explanation: "Kennedy's youthful, confident look contrasted with Nixon's pale appearance after an illness. Kennedy became the first \"television president.\""
  },
  {
    id: "ge195", term: "free media", area: "campaigns", topic: "5.10",
    questionType: "compare", difficulty: "medium",
    question: "Why do campaigns schedule events early enough in the day to make the evening news?",
    options: ["News coverage is free media, unlike costly television commercials", "Federal law requires the networks to air every event a candidate holds", "Evening news slots are reserved for paid political ads", "Morning events are banned in most states"],
    answer: "News coverage is free media, unlike costly television commercials",
    explanation: "A short news segment showing a candidate touring a factory costs nothing. In 2016 Trump received an estimated $200 million or more in free media as networks covered his rallies."
  },
  {
    id: "ge196", term: "dark ads", area: "campaigns", topic: "5.10",
    questionType: "definition", difficulty: "medium",
    question: "Dark ads are",
    options: ["attack ads that may air only after 10 p.m. on cable television channels", "anonymous social media posts shown only in a targeted audience's feeds", "ads paid for by foreign governments and banned by the FEC", "ads that a candidate personally approves on camera"],
    answer: "anonymous social media posts shown only in a targeted audience's feeds",
    explanation: "Dark ads ran by the thousands on Facebook and Twitter in 2016, tailored to personality types and designed to stoke emotions like anger or fear. The platforms promised more transparency."
  },
  {
    id: "ge197", term: "microtargeting", area: "campaigns", topic: "5.10",
    questionType: "application", difficulty: "hard",
    question: "A campaign uses data about hobbies, values, and interests to show one persuadable voter an issue-heavy ad and another an image-based ad. This practice is",
    options: ["horse-race journalism", "front-loading", "microtargeting using psychographics", "narrowcasting by a broadcast network"],
    answer: "microtargeting using psychographics",
    explanation: "Platforms like Facebook let campaigns identify persuadable voters by specific traits and test even small details, like a button's color. Different personality types see different ads."
  },
  {
    id: "ge198", term: "social media", area: "campaigns", topic: "5.10",
    questionType: "case", difficulty: "hard",
    question: "Why was Barack Obama's 2012 social media outreach so effective, according to AMSCO?",
    options: ["Federal law required social media sites to show his ads for free", "Supporters relayed targeted messages to trusting friends", "His campaign stopped using television entirely", "Social media let him avoid reporting donors to the FEC"],
    answer: "Supporters relayed targeted messages to trusting friends",
    explanation: "Supporters gave the campaign access to their connections, which were cross-checked against party data. Digital ads also cost far less - about $14.5 million on YouTube versus $47 million for comparable TV."
  },
  {
    id: "ge199", term: "mixed", area: "campaigns", topic: "5.10",
    questionType: "scenario", difficulty: "hard",
    question: "In 2016, Hillary Clinton won the national popular vote by about 3 million, while Donald Trump won 306 electoral votes to her 232. Which explanation fits AMSCO's account?",
    options: ["Several states split their electors in proportion to the popular vote", "Her huge margins came in big states; he won Rust Belt states narrowly", "Third-party candidates won enough electoral votes to change the outcome", "The House of Representatives chose the winner after no one won a majority"],
    answer: "Her huge margins came in big states; he won Rust Belt states narrowly",
    explanation: "Winner-take-all rewards winning many states by small margins over winning a few by huge ones. Trump took Pennsylvania, Wisconsin and Michigan by razor-thin margins."
  },

  // =====================================================================
  // TOPIC 5.11 - CAMPAIGN FINANCE
  // =====================================================================
  {
    id: "ge200", term: "Federal Election Campaign Act", area: "campaigns", topic: "5.11",
    questionType: "process", difficulty: "medium",
    question: "Which sequence correctly orders these campaign finance milestones?",
    options: ["BCRA (2002), FECA (1971), Buckley v. Valeo (1976), FECA amendments (1974)", "Buckley v. Valeo (1976), FECA (1971), BCRA (2002), FECA amendments (1974)", "FECA amendments (1974), BCRA (2002), FECA (1971), Buckley v. Valeo (1976)", "FECA (1971), FECA amendments creating the FEC (1974), Buckley v. Valeo (1976), BCRA (2002)"],
    answer: "FECA (1971), FECA amendments creating the FEC (1974), Buckley v. Valeo (1976), BCRA (2002)",
    explanation: "FECA tightened reporting; after the costly 1972 race and Watergate, the 1974 amendments set contribution limits and created the FEC; Buckley trimmed them; BCRA targeted soft money; Citizens United (2010) followed."
  },
  {
    id: "ge201", term: "Federal Election Campaign Act", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "medium",
    question: "Which was a key provision of the 1974 amendments to the Federal Election Campaign Act?",
    options: ["Banning all corporate and union political action committees", "Limiting individual contributions to $1,000 per election", "Requiring candidates to say \"I approve this message\" in ads", "Allowing unlimited donations to Super PACs"],
    answer: "Limiting individual contributions to $1,000 per election",
    explanation: "The 1974 law capped individual ($1,000) and PAC ($5,000) gifts per election, defined PACs, capped candidates' own contributions and spending, and created a voluntary public fund for presidential candidates."
  },
  {
    id: "ge202", term: "Federal Election Commission", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "easy",
    question: "Which agency enforces federal campaign finance law and makes candidates' donor records public?",
    options: ["the Federal Communications Commission", "the Internal Revenue Service", "the Government Printing Office", "the Federal Election Commission"],
    answer: "the Federal Election Commission",
    explanation: "The FEC requires candidates to register and report donations and spending quarterly. Its commissioners, appointed by the president and confirmed by the Senate, are always evenly split between Democrats and Republicans."
  },
  {
    id: "ge203", term: "Federal Election Commission", area: "campaigns", topic: "5.11",
    questionType: "compare", difficulty: "hard",
    question: "Why might Congress have required the FEC's commissioners to be evenly divided between Democrats and Republicans?",
    options: ["So neither party can use the agency to punish the other, though ties can stall enforcement", "So the FEC can break ties in close presidential elections", "So each party can appoint its own nominees without Senate confirmation", "So that the FEC mirrors the partisan makeup of the Electoral College"],
    answer: "So neither party can use the agency to punish the other, though ties can stall enforcement",
    explanation: "An agency that polices campaigns could be a partisan weapon. Equal division guards against that, but deadlocked votes can also leave rules unenforced."
  },
  {
    id: "ge204", term: "Buckley v. Valeo", area: "campaigns", topic: "5.11",
    questionType: "case", difficulty: "medium",
    question: "What did the Supreme Court decide in Buckley v. Valeo (1976)?",
    options: ["All limits on campaign contributions were struck down as censorship", "Contribution limits stood; limits on spending were struck down", "Corporations could spend unlimited treasury funds on campaign ads", "Candidates must accept public funding in presidential elections"],
    answer: "Contribution limits stood; limits on spending were struck down",
    explanation: "The Court saw spending as protected speech but allowed limits on gifts to prevent corruption. The ruling left a loophole: spending by non-candidates was unregulated."
  },
  {
    id: "ge205", term: "hard money", area: "campaigns", topic: "5.11",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing correctly distinguishes hard money from soft money?",
    options: ["Hard: unregulated gifts to parties or groups. Soft: limited, tracked gifts to candidates", "Hard: money raised online. Soft: money raised at formal fundraising dinners", "Hard: money spent on TV ads. Soft: money spent on yard signs and bumper stickers", "Hard: limited, tracked gifts to candidates. Soft: unregulated gifts to parties or groups"],
    answer: "Hard: limited, tracked gifts to candidates. Soft: unregulated gifts to parties or groups",
    explanation: "FECA covered only money going to and from a candidate's treasury. Soft money let parties flood districts with ads late in campaigns, and its spending escalated until BCRA."
  },
  {
    id: "ge206", term: "soft money", area: "campaigns", topic: "5.11",
    questionType: "scenario", difficulty: "hard",
    question: "In the 1990s, a party used large unregulated donations to run late ads attacking a House candidate's opponent. Which reform was aimed at exactly this?",
    options: ["the Bipartisan Campaign Reform Act's ban on soft money to national parties", "the 1974 FECA limit on individual contributions to candidates", "the Twenty-fourth Amendment's ban on poll taxes", "the Fairness Doctrine's requirement to air opposing views"],
    answer: "the Bipartisan Campaign Reform Act's ban on soft money to national parties",
    explanation: "McCain-Feingold banned soft money contributions to the national parties and restricted pre-election issue ads funded by organizations' treasuries."
  },
  {
    id: "ge207", term: "Bipartisan Campaign Reform Act", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "medium",
    question: "Which provision of the Bipartisan Campaign Reform Act (2002) can viewers notice in nearly every candidate ad?",
    options: ["A running total of how much the ad cost", "The candidate's on-air statement, \"I approve this message\"", "A list of every donor who paid for the ad", "A required rebuttal from the opposing candidate at the end of each ad"],
    answer: "The candidate's on-air statement, \"I approve this message\"",
    explanation: "The approval statement, lasting at least four seconds, shows who stands behind an ad. BCRA also banned soft money to national parties and raised hard-money limits to $2,000 (later indexed)."
  },
  {
    id: "ge208", term: "Citizens United v. FEC", area: "campaigns", topic: "5.11",
    questionType: "case", difficulty: "medium",
    question: "What did the Supreme Court hold in Citizens United v. FEC (2010)?",
    options: ["Corporations may give unlimited money directly to candidates' campaigns", "All disclosure requirements for political ads violate the First Amendment", "Corporations and unions may spend unlimited sums on independent ads", "Congress may ban political documentaries in the 60 days before an election"],
    answer: "Corporations and unions may spend unlimited sums on independent ads",
    explanation: "The 5:4 majority called BCRA's ban on corporate electioneering communications censorship. Spending must be independent - not coordinated with a candidate - and the Court upheld the disclosure requirements."
  },
  {
    id: "ge209", term: "Citizens United v. FEC", area: "campaigns", topic: "5.11",
    questionType: "document", difficulty: "hard",
    question: "Justice Kennedy wrote that BCRA's ban was a \"classic example of censorship\" and that \"political speech must prevail against laws that would suppress it.\" Which constitutional principle drove the majority?",
    options: ["The commerce clause lets Congress regulate any political spending that crosses state lines", "Free speech protects political spending, regardless of whether the speaker is a corporation", "Equal protection requires every candidate to have equal campaign funds", "The Tenth Amendment reserves election finance rules to the states"],
    answer: "Free speech protects political spending, regardless of whether the speaker is a corporation",
    explanation: "The majority rejected restrictions on \"disfavored speakers.\" Critics, including President Obama, warned it would \"open the floodgates to special interests.\""
  },
  {
    id: "ge210", term: "Citizens United v. FEC", area: "campaigns", topic: "5.11",
    questionType: "compare", difficulty: "hard",
    question: "How do Buckley v. Valeo and Citizens United v. FEC compare?",
    options: ["Both treat spending as speech; Citizens United applied it to corporate ads", "Buckley struck down all contribution limits; Citizens United restored them", "Both upheld BCRA's ban on corporate election ads", "Buckley applied only to presidential races and Citizens United only to Congress"],
    answer: "Both treat spending as speech; Citizens United applied it to corporate ads",
    explanation: "Buckley (1976) let Congress limit gifts to candidates but not spending; Citizens United (2010) extended the spending protection to independent corporate and union ads. Both trace to concerns about faction in Federalist No. 10."
  },
  {
    id: "ge211", term: "McCutcheon v. FEC", area: "campaigns", topic: "5.11",
    questionType: "case", difficulty: "hard",
    question: "What did McCutcheon v. FEC (2014) change?",
    options: ["It struck down the limit on how much one donor may give to a single candidate", "It banned joint fundraising committees", "It struck down the limit on how much one donor may give to all candidates combined in a cycle", "It required Super PACs to disclose every donor within 24 hours"],
    answer: "It struck down the limit on how much one donor may give to all candidates combined in a cycle",
    explanation: "Per-candidate limits survived, but the aggregate cap fell. Joint fundraising committees then let wealthy donors write one huge check split among many candidates and party committees."
  },
  {
    id: "ge212", term: "dark money", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "medium",
    question: "Political spending whose original donors are hidden from the public is called",
    options: ["dark money", "hard money", "soft money", "bundling"],
    answer: "dark money",
    explanation: "Ads must say who paid for them, but money routed through nonprofits can obscure its true source. Dark money spending rose from $5.2 million in 2006 to at least $183.5 million in 2016."
  },
  {
    id: "ge213", term: "dark money", area: "campaigns", topic: "5.11",
    questionType: "compare", difficulty: "hard",
    question: "Which statement about the parties and outside money after Citizens United matches AMSCO?",
    options: ["Only Republican candidates have accepted Super PAC support since 2010", "Democrats decry it, yet their candidates also use Super PACs", "Both parties refused outside money in 2016 to protest the ruling", "Dark money now flows exclusively to third-party candidates"],
    answer: "Democrats decry it, yet their candidates also use Super PACs",
    explanation: "Conservative groups spent most of the 2016 dark money, but Clinton benefited from a \"small army\" of super PACs - roughly 18 percent of her contributions came from such sources, versus about 12 percent of Trump's."
  },
  {
    id: "ge214", term: "connected PACs", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "medium",
    question: "A corporation cannot give campaign money from its own treasury, but its employees donate to a separate fund that gives directly to candidates within strict limits. That fund is",
    options: ["a Super PAC", "a 501(c)(3)", "a connected PAC", "a joint fundraising committee"],
    answer: "a connected PAC",
    explanation: "Connected PACs, also called separate segregated funds, are formed by corporations, unions or trade groups and may solicit only from members."
  },
  {
    id: "ge215", term: "nonconnected PACs", area: "campaigns", topic: "5.11",
    questionType: "compare", difficulty: "hard",
    question: "How does a leadership PAC differ from a candidate's own campaign committee?",
    options: ["It may raise unlimited sums and coordinate fully with the official's campaign", "It is an officeholder's PAC for helping other candidates", "It may collect money only from members of a sponsoring corporation", "It is run by the FEC on behalf of party leaders"],
    answer: "It is an officeholder's PAC for helping other candidates",
    explanation: "Leadership PACs are a type of nonconnected PAC: they raise from the public, give to candidates within limits, and help leaders build loyalty - like Mitch McConnell's Leadership Fund."
  },
  {
    id: "ge216", term: "Super PACs", area: "campaigns", topic: "5.11",
    questionType: "definition", difficulty: "medium",
    question: "Which statement describes a Super PAC?",
    options: ["It may give unlimited money directly to a candidate's campaign", "It may collect only from members of its sponsoring union", "It must give equally to both major parties", "It may raise and spend unlimited sums but may not coordinate with a candidate"],
    answer: "It may raise and spend unlimited sums but may not coordinate with a candidate",
    explanation: "Super PACs - independent-expenditure-only committees - grew out of Citizens United and SpeechNow.org v. FEC (2010), which removed limits on contributions to them."
  },
  {
    id: "ge217", term: "Super PACs", area: "campaigns", topic: "5.11",
    questionType: "scenario", difficulty: "hard",
    question: "A billionaire writes a $10 million check to a group that runs ads praising a Senate candidate. Under the rules AMSCO describes, the gift is legal only if",
    options: ["the candidate personally approves each ad on camera", "the money is split into $2,700 pieces among family members", "the group is a Super PAC acting independently of the campaign", "the group spends all of it in the final 60 days before the election"],
    answer: "the group is a Super PAC acting independently of the campaign",
    explanation: "Unlimited contributions are allowed only to independent groups. Giving that much directly to the campaign, or coordinating the ads with it, would break contribution limits."
  },
  {
    id: "ge218", term: "joint fundraising committees", area: "campaigns", topic: "5.11",
    questionType: "application", difficulty: "hard",
    question: "How have joint fundraising committees changed the role of political parties since McCutcheon?",
    options: ["Parties have lost all access to large donors and depend on small online gifts", "Parties now run every Super PAC directly and coordinate their ads", "Parties route big checks back to themselves through state committees", "Parties have been replaced by the FEC as the main source of campaign funds"],
    answer: "Parties route big checks back to themselves through state committees",
    explanation: "State party members of a JFC may send their shares to the national committee. AMSCO says the party has shifted from a top-down structure to a horizontal web that includes Super PACs and JFCs."
  },
  {
    id: "ge219", term: "mixed", area: "campaigns", topic: "5.11",
    questionType: "document", difficulty: "hard",
    question: "Mark Hanna, William McKinley's campaign manager, is credited with saying, \"There are two things that are important in politics. The first is money and I can't remember what the second one is.\" Which development from Topic 5.11 best supports his claim today?",
    options: ["Public financing now pays for nearly every presidential campaign", "BCRA eliminated the role of money in congressional races", "The FEC limits every campaign to the same total budget", "A few donors now supply much of the outside money"],
    answer: "A few donors now supply much of the outside money",
    explanation: "Five years after Citizens United, about 60 percent of $1 billion in PAC donations came from 195 people or couples, and in 2016 the top 40 donors gave over $1 billion."
  },

  // =====================================================================
  // TOPIC 5.12 - THE MEDIA
  // =====================================================================
  {
    id: "ge220", term: "free press", area: "media", topic: "5.12",
    questionType: "case", difficulty: "medium",
    question: "Why does AMSCO mark John Peter Zenger's colonial trial as the beginning of an American free press?",
    options: ["The royal governor granted him a license to publish without censorship", "The jury acquitted him after his lawyer argued truth as a defense", "The court ruled that newspapers could not be taxed by the Crown", "Parliament passed a law protecting colonial printers"],
    answer: "The jury acquitted him after his lawyer argued truth as a defense",
    explanation: "Zenger criticized New York's royal governor. English law did not accept truth as a defense, but the jury did, a radical verdict that foreshadowed the First Amendment's press clause."
  },
  {
    id: "ge221", term: "Fourth Estate", area: "media", topic: "5.12",
    questionType: "definition", difficulty: "medium",
    question: "The media are sometimes called the \"Fourth Estate\" because",
    options: ["they are the fourth branch of government created by Article IV of the Constitution", "their influence on opinion and policy rivals that of the three branches", "they were the fourth group granted voting rights", "they are regulated by the fourth executive department"],
    answer: "their influence on opinion and policy rivals that of the three branches",
    explanation: "Governments have a love-hate relationship with the press, which can shape public opinion, government operations and policy almost as effectively as government itself."
  },
  {
    id: "ge222", term: "news bureaus", area: "media", topic: "5.12",
    questionType: "definition", difficulty: "medium",
    question: "When the Associated Press opened offices in Albany and Washington, beyond its New York headquarters, these offices were",
    options: ["affiliates", "think tanks", "Hill committees", "news bureaus"],
    answer: "news bureaus",
    explanation: "News bureaus let an organization gather stories where news happens. AP editors in New York then shaped and sent stories across the country over the telegraph."
  },
  {
    id: "ge223", term: "Associated Press", area: "media", topic: "5.12",
    questionType: "application", difficulty: "hard",
    question: "Why did the Associated Press adopt standardized, unbiased reporting?",
    options: ["Congress required wire services to be neutral in exchange for telegraph access", "The Government Printing Office refused to print partisan stories", "It sold the same stories to many newspapers with different readers and views", "Its founders belonged to no political party"],
    answer: "It sold the same stories to many newspapers with different readers and views",
    explanation: "A shared story had to appeal to a range of customers. Earlier papers, like Hamilton's Gazette of the United States and Jefferson's National Gazette, had been openly partisan."
  },
  {
    id: "ge224", term: "investigative reporting", area: "media", topic: "5.12",
    questionType: "case", difficulty: "medium",
    question: "Ida Tarbell's exposé of Standard Oil and Jacob Riis's portraits of city slums are examples of",
    options: ["horse-race journalism", "op-ed commentary", "investigative reporting by muckrakers", "narrowcasting"],
    answer: "investigative reporting by muckrakers",
    explanation: "Progressive Era journalists dug deep to expose corruption and spur reform. Theodore Roosevelt called them muckrakers as a criticism; Lincoln Steffens later wore the label with pride."
  },
  {
    id: "ge225", term: "broadcast networks", area: "media", topic: "5.12",
    questionType: "definition", difficulty: "medium",
    question: "A broadcast network sends programming",
    options: ["only to paying cable subscribers in one region", "from one central location to many local stations called affiliates", "directly to individual viewers over the internet", "from local stations up to a national headquarters for review and approval"],
    answer: "from one central location to many local stations called affiliates",
    explanation: "Radio networks were in full force by the 1930s, and television followed the same model after World War II."
  },
  {
    id: "ge226", term: "affiliates", area: "media", topic: "5.12",
    questionType: "application", difficulty: "easy",
    question: "A local station in Ohio carries NBC's national evening newscast along with its own local news. The station is an NBC",
    options: ["news bureau", "think tank", "wire service", "affiliate"],
    answer: "affiliate",
    explanation: "Affiliates are the local stations a network feeds. Local TV news still draws more viewers than the national networks or cable channels, largely for traffic and weather."
  },
  {
    id: "ge227", term: "Big Three networks", area: "media", topic: "5.12",
    questionType: "compare", difficulty: "medium",
    question: "Which statement about the Big Three networks - ABC, CBS, and NBC - matches AMSCO?",
    options: ["They stopped producing news once cable channels appeared", "They were created by the FCC in 1996 to compete with Fox News", "They broadcast only to paying cable subscribers", "Their evening newscasts still lead as Americans' key source of TV political news"],
    answer: "Their evening newscasts still lead as Americans' key source of TV political news",
    explanation: "The Big Three set the tone for TV journalism after World War II. Their evening newscasts draw 23 to 25 million combined viewers nightly, far more than cable news's roughly 3 million."
  },
  {
    id: "ge228", term: "investigative reporting", area: "media", topic: "5.12",
    questionType: "case", difficulty: "hard",
    question: "Edward R. Murrow's See It Now presented examples of Senator Joseph McCarthy's abusive tactics in the 1950s. What role was Murrow playing?",
    options: ["watchdog, exposing an abuse of power", "scorekeeper, tracking McCarthy's poll numbers", "gatekeeper for McCarthy's own press releases", "party spokesman for the Democrats"],
    answer: "watchdog, exposing an abuse of power",
    explanation: "Viewers trusted a reliable reporter over an aggressive politician, which helped bring about McCarthy's downfall and strengthened television's linkage function."
  },
  {
    id: "ge229", term: "Cable News Network", area: "media", topic: "5.12",
    questionType: "compare", difficulty: "medium",
    question: "How did CNN, launched by Ted Turner in 1980, change television news?",
    options: ["It replaced local news with national news in every market", "It ended the use of anchors in favor of unedited footage", "It created a constant 24-hour news cycle", "It was the first network to cover presidential conventions"],
    answer: "It created a constant 24-hour news cycle",
    explanation: "With MSNBC and Fox News arriving in the mid-1990s, news became a fluid cycle. AMSCO links the constant cycle to the intense coverage of the Clinton-Lewinsky scandal, when earlier presidents' rumored affairs had stayed gossip."
  },
  {
    id: "ge230", term: "horse-race journalism", area: "media", topic: "5.12",
    questionType: "definition", difficulty: "medium",
    question: "Coverage that focuses on who is leading and who is falling behind, rather than on candidates' proposals, is called",
    options: ["investigative reporting", "political analysis", "an editorial", "horse-race journalism"],
    answer: "horse-race journalism",
    explanation: "Poll numbers change daily and are easy to explain in short segments, while policy positions stay static, so once reported they stop being \"news.\""
  },
  {
    id: "ge231", term: "scorekeeper", area: "media", topic: "5.12",
    questionType: "application", difficulty: "medium",
    question: "After an election, the press reports the new president's approval ratings and declares a budget fight a \"win\" or \"loss.\" This is the media's",
    options: ["gatekeeper role", "scorekeeper role", "watchdog role", "affiliate role"],
    answer: "scorekeeper role",
    explanation: "Scorekeeping continues beyond campaigns. AMSCO warns it turns politics into popularity contests rather than judgments on qualifications and platforms."
  },
  {
    id: "ge232", term: "gatekeeper", area: "media", topic: "5.12",
    questionType: "definition", difficulty: "medium",
    question: "The media act as gatekeepers by",
    options: ["screening which candidates may appear on the ballot", "deciding which stories are newsworthy", "controlling which reporters may enter the White House", "deciding which voters may register at polling places"],
    answer: "deciding which stories are newsworthy",
    explanation: "Far more happens than fits in a broadcast. What editors choose to cover influences which issues people contact Congress about - as with the 2017 Weinstein reporting that sparked #MeToo."
  },
  {
    id: "ge233", term: "watchdog", area: "media", topic: "5.12",
    questionType: "application", difficulty: "easy",
    question: "Reporters who won a Pulitzer Prize for investigating the flood of opioids into West Virginia, prompting new state laws, were acting as",
    options: ["scorekeepers", "affiliates", "pundits", "watchdogs"],
    answer: "watchdogs",
    explanation: "The watchdog role means investigating government or industry for corruption, scandal or inefficiency. Congress sometimes acts only after the press brings an issue to light."
  },
  {
    id: "ge234", term: "watchdog", area: "media", topic: "5.12",
    questionType: "compare", difficulty: "hard",
    question: "Which pairing correctly matches media roles to examples?",
    options: ["Watchdog: daily poll updates in a campaign. Gatekeeper: Woodward and Bernstein on Watergate", "Watchdog: Woodward and Bernstein on Watergate. Gatekeeper: editors choosing to lead with the #MeToo story", "Scorekeeper: Murrow's exposure of McCarthy. Watchdog: reporting approval ratings", "Gatekeeper: Tarbell's exposé of Standard Oil. Scorekeeper: the Pentagon Papers"],
    answer: "Watchdog: Woodward and Bernstein on Watergate. Gatekeeper: editors choosing to lead with the #MeToo story",
    explanation: "Watchdogs expose wrongdoing; gatekeepers decide what becomes news; scorekeepers track winners and losers."
  },
  {
    id: "ge235", term: "adversarial press", area: "media", topic: "5.12",
    questionType: "process", difficulty: "hard",
    question: "Which events does AMSCO credit with turning the American press into an adversarial press?",
    options: ["The Zenger trial followed by the First Amendment", "The creation of CNN followed by the rise of social media", "Kennedy's televised press conferences followed by the Fairness Doctrine", "Skeptical Vietnam War reporting followed by the Watergate investigation"],
    answer: "Skeptical Vietnam War reporting followed by the Watergate investigation",
    explanation: "Reporters in Vietnam questioned official optimism - Walter Cronkite's 1968 doubts led Johnson to say he had lost America - and Woodward and Bernstein's Watergate reporting helped force Nixon out."
  },

  // =====================================================================
  // TOPIC 5.13 - CHANGING MEDIA
  // =====================================================================
  {
    id: "ge236", term: "political reporting", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "easy",
    question: "Objective, \"just-the-facts\" coverage of government is called",
    options: ["commentary", "an op-ed", "narrowcasting", "political reporting"],
    answer: "political reporting",
    explanation: "This model grew as newspapers and wire services sought broad audiences, and it still separates trusted reporters from those with an ideological agenda."
  },
  {
    id: "ge237", term: "sound bites", area: "media", topic: "5.13",
    questionType: "application", difficulty: "medium",
    question: "Bernie Sanders condensed his message into one line: \"The top 1/10 of 1 percent now owns almost as much wealth as the bottom 90 percent.\" Politicians craft lines like this as",
    options: ["sound bites", "editorials", "op-eds", "news bureaus"],
    answer: "sound bites",
    explanation: "Sound bites are short, vivid excerpts - often about eight seconds - that carry a message. Professor Jeffery Scheuer warns a sound-bite culture \"thrives on simplicity and disdains complexity.\""
  },
  {
    id: "ge238", term: "C-SPAN", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "medium",
    question: "Which statement about C-SPAN is accurate?",
    options: ["It is a government agency that owns and operates the cameras in the Supreme Court's courtroom", "It is a commercial network funded mainly by political advertising", "It is a privately funded, nonprofit cable network that carries House and Senate floor debates", "It broadcasts only presidential press conferences"],
    answer: "It is a privately funded, nonprofit cable network that carries House and Senate floor debates",
    explanation: "C-SPAN began covering the House in 1979 and the Senate (C-SPAN 2) in 1986. Congress owns the chamber cameras; C-SPAN receives and broadcasts the feed and covers hearings and events too."
  },
  {
    id: "ge239", term: "press coverage of the branches", area: "media", topic: "5.13",
    questionType: "compare", difficulty: "hard",
    question: "Which comparison of press coverage of the three branches matches AMSCO?",
    options: ["Federal courts are televised daily, while the president rarely talks to the press", "The president draws daily coverage, while federal courts generally bar cameras", "Congress is the most covered branch because its stories fit easily into short segments", "All three branches are covered gavel-to-gavel on C-SPAN"],
    answer: "The president draws daily coverage, while federal courts generally bar cameras",
    explanation: "About 2,000 reporters hold White House credentials. Congressional stories are technical and hard to fit into headlines, and Justice Scalia warned that televised arguments would become 15-second clips."
  },
  {
    id: "ge240", term: "political analysis", area: "media", topic: "5.13",
    questionType: "compare", difficulty: "medium",
    question: "How does political analysis differ from commentary?",
    options: ["Analysis is the newspaper's official opinion; commentary is unsigned news", "Analysis appears only on cable TV; commentary only in print", "Analysis reports poll numbers; commentary reports election results", "Analysis explains without opining; commentary offers opinion"],
    answer: "Analysis explains without opining; commentary offers opinion",
    explanation: "Analysis - usually by experts - helps citizens understand complex subjects. AMSCO notes analysis from ideological think tanks is likely biased, unlike analysis from groups that shield research from funders."
  },
  {
    id: "ge241", term: "commentary", area: "media", topic: "5.13",
    questionType: "application", difficulty: "medium",
    question: "A cable news segment features two partisan strategists arguing about a bill, each hoping to impress the network. According to AMSCO, viewers should treat this as",
    options: ["political reporting held to just-the-facts standards", "commentary, which is unlikely to be purely objective", "a sound bite chosen by the network's gatekeeper", "an editorial stating the network's official position"],
    answer: "commentary, which is unlikely to be purely objective",
    explanation: "Cable networks hire commentators to draw audiences. As outlets multiplied, the line between news and opinion blurred, and a 2018 Pew study found the public has trouble telling fact from opinion."
  },
  {
    id: "ge242", term: "editorials", area: "media", topic: "5.13",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing correctly distinguishes editorials from op-eds?",
    options: ["Editorials are signed by guest writers; op-eds give the paper's unsigned official view", "Editorials appear only online; op-eds appear only in print", "Editorials report the news objectively; op-eds report poll results", "Editorials are unsigned and give the paper's official view; op-eds are signed pieces by individual writers"],
    answer: "Editorials are unsigned and give the paper's official view; op-eds are signed pieces by individual writers",
    explanation: "Editorials, drafted by a team of editors, represent the publication. Op-eds - named for appearing opposite the editorial page - let other voices, including guest citizens, argue their positions."
  },
  {
    id: "ge243", term: "op-eds", area: "media", topic: "5.13",
    questionType: "application", difficulty: "easy",
    question: "A retired teacher's signed column arguing for higher school funding appears on the page opposite the newspaper's own opinion pieces. It is",
    options: ["an op-ed", "an editorial", "a news bureau report", "a sound bite"],
    answer: "an op-ed",
    explanation: "Op-eds carry a byline and offer opinions that may differ from the paper's. Interest groups also write op-eds to sway public opinion."
  },
  {
    id: "ge244", term: "narrowcasting", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "medium",
    question: "Programming aimed at a specific, often ideological audience rather than the mass public is called",
    options: ["broadcasting", "gatekeeping", "bundling", "narrowcasting"],
    answer: "narrowcasting",
    explanation: "The demand for around-the-clock content and competition for viewers encouraged outlets with a political agenda and targeted audiences."
  },
  {
    id: "ge245", term: "Fairness Doctrine", area: "media", topic: "5.13",
    questionType: "process", difficulty: "hard",
    question: "Which chain of events does AMSCO trace from a 1987 policy change?",
    options: ["The FCC was created, NBC sold a network, and ABC was born", "C-SPAN began broadcasting, Congress became more popular, and turnout rose", "CNN launched, the news cycle became constant, and newspapers grew", "The doctrine ended, talk radio grew, and audiences' views hardened"],
    answer: "The doctrine ended, talk radio grew, and audiences' views hardened",
    explanation: "Without the requirement to air alternative viewpoints, outlets could serve like-minded communities. Rush Limbaugh's show reached as many as 20 million listeners by 2008."
  },
  {
    id: "ge246", term: "talk radio", area: "media", topic: "5.13",
    questionType: "case", difficulty: "medium",
    question: "Why did Rush Limbaugh's talk radio show succeed, according to AMSCO?",
    options: ["Federal law required stations to air it during the years the Fairness Doctrine was in effect", "It created a sense of community among listeners already inclined to agree", "It presented liberal and conservative views in equal measure", "It was carried only on public radio stations"],
    answer: "It created a sense of community among listeners already inclined to agree",
    explanation: "Talk radio became a common way for Republicans to get political news. With no duty to present other views, listeners' beliefs went unchallenged."
  },
  {
    id: "ge247", term: "Federal Communications Commission", area: "media", topic: "5.13",
    questionType: "case", difficulty: "hard",
    question: "In 1941 the Federal Communications Commission forbade NBC from operating two networks. What does this show about the FCC's role?",
    options: ["It writes the content of network newscasts to ensure accuracy", "It enforces campaign contribution limits on broadcast ads", "It owns the cameras in the House and Senate chambers", "It regulates ownership to prevent monopolies"],
    answer: "It regulates ownership to prevent monopolies",
    explanation: "Created by the 1934 Federal Communications Act, the FCC regulates radio, television, wire and satellite content and ownership. It should not be confused with the FEC, which polices campaign money."
  },
  {
    id: "ge248", term: "Fox News Channel", area: "media", topic: "5.13",
    questionType: "compare", difficulty: "medium",
    question: "How did the Fox News Channel, launched in 1996, change cable news?",
    options: ["It gave conservatives a top-rated cable channel", "It was the first 24-hour news channel in the United States", "It was created by the FCC to restore the Fairness Doctrine", "It replaced the Big Three networks' evening newscasts"],
    answer: "It gave conservatives a top-rated cable channel",
    explanation: "Rupert Murdoch's channel, with slogans like \"Fair and Balanced,\" took the top cable spot after September 11 and has held it. CNN, not Fox, invented 24-hour cable news in 1980."
  },
  {
    id: "ge249", term: "Fox News Channel", area: "media", topic: "5.13",
    questionType: "case", difficulty: "hard",
    question: "Martin and Yurukoglu's 2017 study of cable news found what about Fox News?",
    options: ["It moved its viewers' attitudes to the right", "It had no measurable effect on viewers, who already agreed with it", "It moved its coverage left over time to attract more viewers", "It was less trusted by conservatives than CNN or MSNBC"],
    answer: "It moved its viewers' attitudes to the right",
    explanation: "The researchers found Fox more conservative than its viewers and more persuasive than other outlets - estimating that without Fox, John Kerry likely would have won in 2004. CNN, by contrast, tuned its ideology to maximize audience."
  },
  {
    id: "ge250", term: "mainstream media", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "easy",
    question: "The collection of traditional news organizations that still follow an objective news model is often called",
    options: ["talk radio", "narrowcasting", "the mainstream media", "the blogosphere"],
    answer: "the mainstream media",
    explanation: "Conservative critics have accused the mainstream media of liberal bias for two generations; meanwhile ideological outlets have made bias part of their business model."
  },
  {
    id: "ge251", term: "media bias", area: "media", topic: "5.13",
    questionType: "compare", difficulty: "hard",
    question: "Which evidence does AMSCO cite for a liberal tilt in national reporting?",
    options: ["The FCC requires reporters to register as Democrats", "Most national reporters vote Democratic", "Fox News and The Washington Times lean far left", "Republican officials are banned from network interviews"],
    answer: "Most national reporters vote Democratic",
    explanation: "Studies also found the Times and Post described liberal senators more favorably than conservatives. But AMSCO stresses that bias now depends on which media you mean - Fox, MSNBC and born-on-the-web outlets openly lean."
  },
  {
    id: "ge252", term: "confirmation bias", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "medium",
    question: "A voter seeks out only outlets and posts that support what she already believes and dismisses anything that challenges her. This is",
    options: ["confirmation bias", "political efficacy", "the free-rider problem", "the coattail effect"],
    answer: "confirmation bias",
    explanation: "Ideological programming and social media feeds reinforce confirmation bias. Cass Sunstein argues unplanned encounters with irritating views are central to democracy."
  },
  {
    id: "ge253", term: "cyberpolarization", area: "media", topic: "5.13",
    questionType: "definition", difficulty: "hard",
    question: "Cass Sunstein's term for people retreating into self-made online echo chambers, which lowers political knowledge and the quality of debate, is",
    options: ["cyberpolarization", "narrowcasting", "dealignment", "hyperpluralism"],
    answer: "cyberpolarization",
    explanation: "Sunstein says democracy is better served by \"general interest intermediaries\" - traditional, objective outlets that expose people to a shared stream of information."
  },
  {
    id: "ge254", term: "consumer-driven media", area: "media", topic: "5.13",
    questionType: "application", difficulty: "hard",
    question: "News sites now decide what to cover partly by tracking which stories readers click. According to AMSCO, this has shifted the gatekeeper role toward",
    options: ["the FCC, which now approves every headline", "political parties, which control the major search engines", "professional journalists, who now ignore audience data", "average consumers, which can push trivial topics ahead of serious issues"],
    answer: "average consumers, which can push trivial topics ahead of serious issues",
    explanation: "Consumer-driven media follow profits. AMSCO notes cable networks gave Trump an estimated $2 billion in free airtime because his rallies raised ratings."
  },
  {
    id: "ge255", term: "credibility of news sources", area: "media", topic: "5.13",
    questionType: "application", difficulty: "medium",
    question: "A Pew study found that people who got an article through social media could name the original news outlet only about 56 percent of the time, and 10 percent said \"Facebook.\" What does AMSCO conclude?",
    options: ["Facebook has become the nation's most reliable news outlet", "Social media users are more informed than newspaper readers", "News organizations should stop publishing online", "Many readers ignore sources, so media literacy matters"],
    answer: "Many readers ignore sources, so media literacy matters",
    explanation: "Readers who go directly to a news organization's site are likelier to get credible information. Clay Johnson compares news to diet: the problem is too much \"junk\" information, not too much information."
  },
  {
    id: "ge256", term: "mixed", area: "media", topic: "5.13",
    questionType: "scenario", difficulty: "hard",
    question: "In 1960 an average home received three TV stations; by 2014 it received nearly 200. How does AMSCO say increased media choice affects democratic debate?",
    options: ["Knowledge and participation gaps widen as some tune out", "Everyone learns more about politics, so turnout has risen steadily", "No one watches news anymore, so political knowledge has disappeared", "More channels force every outlet to present both sides of each issue"],
    answer: "Knowledge and participation gaps widen as some tune out",
    explanation: "When news was unavoidable at the dinner hour, most people saw it. Now viewers can choose entertainment instead, and people with more political knowledge vote more, so the gap affects participation too."
  },

  // =====================================================================
  // CROSS-CUTTING REVIEW
  // =====================================================================
  {
    id: "ge257", term: "mixed", area: "mixed", topic: "5.3",
    questionType: "compare", difficulty: "easy",
    question: "Which list includes only linkage institutions?",
    options: ["Congress, the presidency, the courts, and the bureaucracy", "the FEC, the FCC, the IRS, and the Census Bureau", "the Constitution, the Bill of Rights, the Declaration, and Federalist No. 10", "political parties, interest groups, elections, and the media"],
    answer: "political parties, interest groups, elections, and the media",
    explanation: "Linkage institutions connect citizens to government. The second list is the government itself; the third lists agencies that regulate some of these institutions."
  },
  {
    id: "ge258", term: "mixed", area: "mixed", topic: "5.11",
    questionType: "compare", difficulty: "hard",
    question: "Which pairing of an agency with its job is INCORRECT?",
    options: ["Federal Communications Commission - enforces campaign contribution limits", "Federal Election Commission - publishes candidates' donors and spending", "Federal Communications Commission - regulates broadcast media ownership", "Federal Election Commission - requires candidates to register and report quarterly"],
    answer: "Federal Communications Commission - enforces campaign contribution limits",
    explanation: "Campaign contribution limits are the FEC's job. The FCC, created in 1934, regulates electronic media content and ownership. The near-identical names make them a classic mix-up."
  },
  {
    id: "ge259", term: "mixed", area: "mixed", topic: "5.5",
    questionType: "compare", difficulty: "hard",
    question: "Single-member districts discourage third parties in congressional races. Which feature of presidential elections has the same effect for the same reason?",
    options: ["front-loading of primaries and caucuses", "the Twenty-third Amendment's electors for DC", "the use of open primaries in half the states", "winner-take-all awarding of electoral votes"],
    answer: "winner-take-all awarding of electoral votes",
    explanation: "Both reward only the plurality winner. A minor party can draw millions of votes and win nothing - as Perot did in 1992 - which pushes voters back to the two major parties."
  },
  {
    id: "ge260", term: "mixed", area: "mixed", topic: "5.8",
    questionType: "scenario", difficulty: "hard",
    question: "A state replaces its closed primary with an open primary. Based on AMSCO, which change is most likely?",
    options: ["Independents can vote in a party's primary, which may help more moderate candidates", "Only longtime party members will be able to vote in the primary", "Party leaders will choose the nominee instead of voters", "Turnout will fall, since voters must now register with a party several months ahead"],
    answer: "Independents can vote in a party's primary, which may help more moderate candidates",
    explanation: "Open primaries let voters pick a party's ballot on election day, widening participation beyond committed partisans, who dominate closed primaries and especially caucuses."
  },
  {
    id: "ge261", term: "mixed", area: "mixed", topic: "5.6",
    questionType: "compare", difficulty: "medium",
    question: "How do interest groups differ from political parties as linkage institutions?",
    options: ["Groups nominate candidates for office; parties only lobby Congress", "Groups are funded by the government; parties by private donors", "Groups seek policy influence; parties seek to win office", "Groups are found only in Washington; parties only in the states"],
    answer: "Groups seek policy influence; parties seek to win office",
    explanation: "Parties run candidates under their label to gain power. Interest groups endorse, donate and lobby but do not seek to govern - though, as with STOP ERA, they can pull parties' positions."
  },
  {
    id: "ge262", term: "mixed", area: "mixed", topic: "5.2",
    questionType: "application", difficulty: "hard",
    question: "Which reform is aimed at the barrier to voting called registration, rather than at the act of casting a ballot itself?",
    options: ["the Australian ballot", "the Help America Vote Act's voting-system upgrade", "the motor-voter law", "absentee voting by mail"],
    answer: "the motor-voter law",
    explanation: "The National Voter Registration Act eased signing up to vote. The Australian ballot, HAVA's machine upgrades and absentee voting all concern how a ballot is cast."
  },
  {
    id: "ge263", term: "mixed", area: "mixed", topic: "5.12",
    questionType: "process", difficulty: "hard",
    question: "Which list puts these media developments in chronological order?",
    options: ["CNN launched, Associated Press founded, Fox News launched, Murrow's World War II radio reports", "Murrow's World War II radio reports, Associated Press founded, Fox News launched, CNN launched", "Fox News launched, CNN launched, Associated Press founded, Murrow's World War II radio reports", "Associated Press founded, Murrow's World War II radio reports, CNN launched, Fox News launched"],
    answer: "Associated Press founded, Murrow's World War II radio reports, CNN launched, Fox News launched",
    explanation: "1848, 1940, 1980, 1996. Wire services built national news, radio and then television brought it into homes, and cable created a constant, increasingly ideological cycle."
  },
  {
    id: "ge264", term: "mixed", area: "mixed", topic: "5.10",
    questionType: "compare", difficulty: "medium",
    question: "Which pairing of a campaign technique with the media trend it relies on is accurate?",
    options: ["Dark ads - network evening news. Free media coverage - paid TV commercials", "Robocalls - newspaper editorials. Sound bites - the Fairness Doctrine", "Dark ads - social media targeting. Free media coverage - TV news reporting of candidate events", "Microtargeting - the Big Three networks. Op-eds - FEC disclosure reports"],
    answer: "Dark ads - social media targeting. Free media coverage - TV news reporting of candidate events",
    explanation: "Dark ads and microtargeting depend on social media data. Free media comes when newsrooms cover a candidate's staged events, unlike paid commercials."
  }
];

// Export for the Node-based validator (harmless in the browser).
if (typeof module !== "undefined") {
  module.exports = { govParticipationVocab, govParticipationBank };
}
