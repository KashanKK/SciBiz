// Edit these arrays to update SciBiz categories.
// Each id must stay unique. The pages and the registration form read this file only.

export const scienceCategories = [
  {
    id: "science-1",
    name: "Placeholder Category 1",
    introduction:
      "Short introduction placeholder for this science category.",
    description:
      "Detailed event description placeholder for Placeholder Category 1. Replace this with the full description of the category.",
    rules:
      "Rules placeholder for Placeholder Category 1. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 1. Replace this with any extra details.",
  },
  {
    id: "science-2",
    name: "Computer Science",
    introduction:
      "Expect algorithmic thinking under pressure, debugging puzzles, and tracking down the signal through the noise",
    description:
      "Detailed event description placeholder for Placeholder Category 2. Replace this with the full description of the category.",
    rules:
      "Rules placeholder for Placeholder Category 2. Replace this with the eligibility, format, and rules for the category.",
      additional: [
        "Block-Based Programming",
        "Variables, Loops & Conditionals",
        "Events, Functions & Program Logic",
        "Debugging",
        "Binary, ASCII & Hex",
        "Basic Encodings & Ciphers",
        "File Metadata & Simple Digital Forensics"
      ],
   
      details: [
        {
          title: "Round 1",
          content: "A system has gone quiet, but it did not leave cleanly. What remains are fragments: ordinary files, forgotten traces, missing pieces and details that may or may not matter. You will work as a digital forensics team, examining a preserved computer system to reconstruct the incident from the evidence left behind. Your task is not to search for one obvious answer, but to understand what happened from what was left behind. Some clues will connect. Others may exist only to make you think they do."
        },
        {
          title: "Round 2",
          content: "A brief will be placed before you, and from it you must build something that works. Using a block-based game development platform, your team will design and program a complete playable game from the brief you receive. The instructions will appear simple enough, but your creation will be judged on far more than appearance: its logic, functionality, creativity and ability to survive conditions you have not yet been told about. At some point, the requirements will change. Whatever you built must change with them. Starting again will not be an option."
        },
        {
          title: "Round 3",
          content: "We are looking for individuals capable of seeing what others overlook. We seek those skilled in cryptography, steganography, programming, logic and the interpretation of hidden information. Somewhere before you is the beginning. No instructions will follow. Those capable of finding the path will know what to do next."
        }
      ],
  },
  {
    id: "science-3",
    name: "Placeholder Category 3",
    introduction:
      "Short introduction placeholder for this science category.",
    description:
      "Detailed event description placeholder for Placeholder Category 3. Replace this with the full description of the category.",
    rules:
      "Rules placeholder for Placeholder Category 3. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 3. Replace this with any extra details.",
  },
];

export const businessCategories = [
  {
    id: "business-1",
    name: "BIZ MUN",
    image: "/src/assets/categories/bizmun.png",
    introduction:
      "Your standard MUN but with a entrepreneurial twist.",
    description:
      "This category redefines the traditional Model United Nations (MUN), as instead of representing countries, delegates take on the roles of renowned CEOs from leading global corporations. To guide participants, a comprehensive study guide will be provided in advance. This guide offers detailed insights into the global challenge that will serve as the central focus of the conference. It includes background information, industry-specific perspectives, and an overview of each CEO’ s company and strategic interests, ensuring that delegates are well-prepared to navigate the committee ’ s complex discussions",
    rules:
      "Rules placeholder for Placeholder Category 1. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 1. Replace this with any extra details.",
  },
  {
    id: "business-2",
    name: "INVESTOMANIA",
    introduction:
      "Interactive Stock Market Simulation.",
    description:
      "Investomania is an interactive stock market simulation spanning over two rounds. Delegates, armed with an allocated budget, will navigate a dynamic portfolio of companies, strategizing to buy and sell shares as market updates roll in throughout the event. This category prioritizes quick thinking and a deep understanding of how the stock market operates, as delegates invest in different companies on the basis of different scenarios detailed in the updates. Only the sharpest investors will rise to the top, where the team with the highest profit claims victory.",
    rules:
      "Rules placeholder for Placeholder Category 2. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 2. Replace this with any extra details.",
  },
  {
    id: "business-3",
    name: "Build Your Own Idea",
    introduction:
      "short intro add later.",
    description:
      "Detailed event description placeholder for Placeholder Category 3. Replace this with the full description of the category.",
    rules:
      "Rules placeholder for Placeholder Category 3. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 3. Replace this with any extra details.",
      details: [
        {
          title: "Elevator Pitch",
          content: "In this round, delegates will be required to deliver a concise and impactful elevator pitch within 90 seconds, presenting an original and innovative startup idea for either a product or a service. The pitch must introduce the product and outline the business model, while providing key insights into the marketing strategy. Delegates must clearly define the problem being addressed and the unique solution being proposed. Pitches should also demonstrate how the business will generate revenue and how marketing strategies will be implemented. The pitch will be followed by a Q&A session with the judges."
        },
        {
          title: "Business Expansion & Strategic Evaluation",
          content: "Round 2 builds upon the start-up ideas qualified from Round 1 and focuses on transforming a strong concept into a structured, feasible, and investmentready business plan. This round evaluates the delegates ’ ability to think analytically, plan strategically, and justify the long-term viability of their startup. Qualified teams will deliver a 6–8 minute formal presentation that expands on their original elevator pitch, demonstrating depth of research, financial understanding, and strategic clarity. Following the presentation, teams will participate in a Q&A session with the judges for 2-3 minutes"
        },
        {
          title: "Crisis: Sell Your Business",
          content: "Round 3 is the final and most intensive stage of the competition. In this round, teams will be placed in a high-pressure, real-world business crisis, testing their ability to think strategically, adapt quickly, and defend their company in front of potential investors."
        }
      ],
  },
  {
    id: "business-4",
    name: "Social Entrepreneurship",
    introduction:
      "Your standard MUN but with a business twist.",
    description:
      "This category redefines the traditional Model United Nations (MUN), as instead of representing countries, delegates take on the roles of renowned CEOs from leading global corporations. To guide participants, a comprehensive study guide will be provided in advance. This guide offers detailed insights into the global challenge that will serve as the central focus of the conference. It includes background information, industry-specific perspectives, and an overview of each CEO’ s company and strategic interests, ensuring that delegates are well-prepared to navigate the committee ’ s complex discussions",
    rules:
      "Rules placeholder for Placeholder Category 1. Replace this with the eligibility, format, and rules for the category.",
    additional:
      "Additional information placeholder for Placeholder Category 1. Replace this with any extra details.",
      details: [
        {
          title: "Company Portfolio Presentation",
          content: "In this round, delegates are given a company portfolio containing details about the company’s history, ownership, structure, and recent developments or crises. They must carefully analyze the portfolio, identify the core problem, and prepare a presentation proposing practical, implementable solutions. Judges evaluate delegates based on critical analysis, creativity, feasibility, and presentation skills"
        },
        {
          title: "Advertisement Defense",
          content: "In this round, delegates will assume that the initiatives proposed in Round 1 have placed the company under public and media attention. Judges will assume the role of news reporters, conducting a press conference to assess the company ’ s social responsibility, credibility, and impact. Delegates will be questioned on the company’ s objectives, decision-making, ethical standards, community engagement, and overall social value. Teams are expected torespond clearly and confidently, demonstrating transparency, accountability, and sensitivity towards stakeholder and community concerns"
        },
      ],  
  },
];
