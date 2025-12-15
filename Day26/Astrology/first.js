document.getElementById("astroForm").addEventListener("submit", function(event) {
      event.preventDefault();

      let firstName = document.getElementById("firstName").value;
      let surname = document.getElementById("surname").value;
      let day = parseInt(document.getElementById("day").value);
      let month = parseInt(document.getElementById("month").value);
      let year = parseInt(document.getElementById("year").value);
       
     
      // Simple astrology-like prediction (for demo)
      let zodiacSigns = [
        "Aries ♈", "Taurus ♉", "Gemini ♊", "Cancer ♋",
        "Leo ♌", "Virgo ♍", "Libra ♎", "Scorpio ♏",
        "Sagittarius ♐", "Capricorn ♑", "Aquarius ♒", "Pisces ♓"
      ];
      
       //Based on months
      let sign = zodiacSigns[(month + day) % 12];

      let prediction = `Hello ${firstName} ${surname}, 
      based on your DOB (${day}/${month}/${year}), 
      your Zodiac sign is ${sign}. 🌟`;

      document.getElementById("result").innerText = prediction;
    });

   
// Based on Date 
  const Compliment=[
  "You have a great sense of humor",
  "Your smile is contagious",
  "You are really kind",
  "You are so thoughtful",
  "You have a positive vibe",
  "You are very creative",
  "You are a great listener",
  "You are so hardworking",
  "You are really smart",
  "You inspire people around you",
  "You are trustworthy",
  "You are fun to be with",
  "You are so supportive",
  "You have a big heart",
  "You are unique",
  "You are very patient",
  "You are brave",
  "You are a problem solver",
  "You have good leadership skills",
  "You are very polite",
  "You are humble",
  "You have great energy",
  "You are talented",
  "You are always helpful",
  "You bring joy to others",
  "You are very confident",
  "You are understanding",
  "You spread positivity",
  "You are dependable",
  "You are amazing just the way you are"
]

  // Size 20
    const victimCardArray = [
  "Takes help, never helps back",
  "Borrows money, never returns",
  "Always complains, never appreciates",
  "Expects gifts, never gives",
  "Takes your time, never values it",
  "Seeks advice, ignores when you need",
  "Plays weak, never supports",
  "Expects forgiveness, never forgives",
  "Needs attention, ignores you",
  "Uses your contacts, never shares theirs",
  "Takes credit, never acknowledges",
  "Calls only in need, never otherwise",
  "Demands loyalty, never loyal",
  "Expects patience, never patient",
  "Wants kindness, never kind",
  "Plays innocent, manipulates later",
  "Needs favors, never favors back",
  "Expects understanding, never understands",
  "Cries for respect, never respects",
  "Always the victim, never responsible"
];


const Recommendation=[
  "Feed a street dog",
  "Plant a tree",
  "Help an elderly person cross the road",
  "Donate clothes you don’t use",
  "Compliment someone genuinely",
  "Give food to a needy person",
  "Help a classmate with studies",
  "Pick up litter from the street",
  "Offer your seat to someone in need",
  "Call your parents and say you love them",
  "Water plants daily",
  "Smile at a stranger",
  "Volunteer at a shelter",
  "Teach a child something new",
  "Help your sibling with homework",
  "Switch off lights when not in use",
  "Share your umbrella when it rains",
  "Donate books to a library",
  "Spend time with grandparents",
  "Encourage someone feeling low",
  "Write a thank-you note",
  "Be polite to service workers",
  "Cook a meal for your family",
  "Support a friend’s small business",
  "Share knowledge online",
  "Give directions to someone lost",
  "Donate blood if you can",
  "Share your food with a friend",
  "Say sorry if you hurt someone",
  "Recycle plastic and paper"
]


const form = document.getElementById("astroForm")

form.addEventListener('submit',(event)=>{
  event.preventDefault();

const Name = document.getElementById('firstName').value;
const SurName = document.getElementById('surname').value;
const Day = Number(document.getElementById('day').value);
const Months = Number(document.getElementById('month').value);
const Year = Number(document.getElementById('year').value);

//console.log(Name, SurName, Day, Months, Year);

const result = document.getElementById('result');

const first_message = `Hello ${Name} ${SurName}`;
const second_message = `Your Zodiac sign is ${zodiacSigns[Months-1]}`;
const third_message = Compliment[Day-1];

const index = Math.floor(Math.random()*20);
const fourth_message = victimCardArray[index];

index = (Name.length*SurName.length*Year)%30;
const fifth_message = Recommendation[index];

index = (Day*Months*Year)%20;
const sixth_message = predictions[index];

result.innerText = `${first_message} ${second_message} ${third_message} ${fourth_message} Our recommendations for you: ${fifth_message} Your future prediction is : ${sixth_message}`;

})