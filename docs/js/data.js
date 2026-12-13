/* Shared illustrative content. No live service data. */
const SERVICES = [
  {
    "id": "service-1",
    "title": "Stress management & counselling signposting",
    "category": "Mental Wellbeing",
    "summary": "Explore mindfulness, stress management and routes to counselling information.",
    "location": "Cedar Room (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-1"
    ],
    "icon": "heart"
  },
  {
    "id": "service-2",
    "title": "Community movement & fitness",
    "category": "Physical Activity",
    "summary": "Find gentle movement, walking groups and fitness activities.",
    "location": "Greenway Meeting Point (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-2"
    ],
    "icon": "activity"
  },
  {
    "id": "service-3",
    "title": "Healthy eating & nutrition",
    "category": "Healthy Living",
    "summary": "Discover practical healthy eating ideas and nutrition information.",
    "location": "Orchard Hall (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-3"
    ],
    "icon": "apple"
  },
  {
    "id": "service-4",
    "title": "Community groups & volunteering",
    "category": "Social Connection",
    "summary": "Meet neighbours, find volunteering opportunities and build social connections.",
    "location": "Cedar Room (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-4"
    ],
    "icon": "people"
  },
  {
    "id": "service-5",
    "title": "Parent and carer support",
    "category": "Family Support",
    "summary": "Explore family activities and information for parents and carers.",
    "location": "Orchard Hall (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-5"
    ],
    "icon": "family"
  },
  {
    "id": "service-6",
    "title": "Age-friendly social activities",
    "category": "Older Adult Support",
    "summary": "Discover accessible activities, friendship groups and gentle movement.",
    "location": "Greenway Meeting Point (Demo venue, Coventry)",
    "cost": "Free information; some activities may cost extra",
    "accessibility": "Step-free access and seating planned; ask support about individual needs.",
    "availability": "Illustrative service information",
    "relatedEventIds": [
      "event-6"
    ],
    "icon": "sun"
  }
];
const EVENTS = [
  {
    "id": "event-1",
    "title": "Mindfulness Workshop",
    "category": "Mental Wellbeing",
    "summary": "Explore mindfulness, stress management and routes to counselling information.",
    "start": "2026-12-18T10:00:00+00:00",
    "end": "2026-12-18T11:00:00+00:00",
    "location": "Cedar Room (Demo venue, Coventry)",
    "priceGBP": 0,
    "capacity": 12,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; no previous experience needed.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": true
  },
  {
    "id": "event-2",
    "title": "Community Walking Group",
    "category": "Physical Activity",
    "summary": "Find gentle movement, walking groups and fitness activities.",
    "start": "2026-12-21T09:30:00+00:00",
    "end": "2026-12-21T10:30:00+00:00",
    "location": "Greenway Meeting Point (Demo venue, Coventry)",
    "priceGBP": 0,
    "capacity": 18,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; no previous experience needed.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": true
  },
  {
    "id": "event-3",
    "title": "Healthy Eating Session",
    "category": "Healthy Living",
    "summary": "Discover practical healthy eating ideas and nutrition information.",
    "start": "2026-12-24T11:00:00+00:00",
    "end": "2026-12-24T12:00:00+00:00",
    "location": "Orchard Hall (Demo venue, Coventry)",
    "priceGBP": 5,
    "capacity": 10,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; no previous experience needed.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": true
  },
  {
    "id": "event-4",
    "title": "Community Volunteering Meetup",
    "category": "Social Connection",
    "summary": "Meet neighbours, find volunteering opportunities and build social connections.",
    "start": "2026-12-27T14:00:00+00:00",
    "end": "2026-12-27T15:00:00+00:00",
    "location": "Cedar Room (Demo venue, Coventry)",
    "priceGBP": 0,
    "capacity": 0,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; no previous experience needed.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": false
  },
  {
    "id": "event-5",
    "title": "Family Wellbeing Morning",
    "category": "Family Support",
    "summary": "Explore family activities and information for parents and carers.",
    "start": "2026-12-30T10:30:00+00:00",
    "end": "2026-12-30T11:30:00+00:00",
    "location": "Orchard Hall (Demo venue, Coventry)",
    "priceGBP": 3,
    "capacity": 15,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; children may attend with a parent or carer.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": false
  },
  {
    "id": "event-6",
    "title": "Gentle Movement & Social Hour",
    "category": "Older Adult Support",
    "summary": "Discover accessible activities, friendship groups and gentle movement.",
    "start": "2027-01-02T13:00:00+00:00",
    "end": "2027-01-02T14:00:00+00:00",
    "location": "Greenway Meeting Point (Demo venue, Coventry)",
    "priceGBP": 0,
    "capacity": 8,
    "access": "Step-free access; seating available. Contact support for individual requirements.",
    "eligibility": "Adults 18+; no previous experience needed.",
    "cancellation": "Use the demo cancellation option on the booking page. No payment or real reservation is involved.",
    "featured": false
  }
];
const NEWS = [
  {
    "id": "fitness",
    "type": "news",
    "title": "New fitness activities",
    "date": "2026-12-10",
    "summary": "Explore gentle movement and walking activities in the hub concept.",
    "body": "The proposed activity programme would offer beginner-friendly sessions with clear information about duration, cost and access. Use the directory to explore the demonstration listings."
  },
  {
    "id": "wellbeing-week",
    "type": "news",
    "title": "Community wellbeing week",
    "date": "2026-12-11",
    "summary": "A proposed week of activities for local residents.",
    "body": "The concept brings together wellbeing workshops, social activities and accessible events. Dates and venues are illustrative, and no real event programme has been announced."
  },
  {
    "id": "walking",
    "type": "story",
    "title": "Finding connection through walking",
    "date": "2026-12-09",
    "summary": "An illustrative scenario about building a walking routine.",
    "body": "In this fictional scenario, a resident discovers a beginner-friendly walking group, checks access information and chooses a suitable session. This is not a participant testimonial."
  },
  {
    "id": "confidence",
    "type": "story",
    "title": "Making online booking easier",
    "date": "2026-12-12",
    "summary": "An illustrative scenario about finding an accessible activity.",
    "body": "A fictional resident uses larger text and clear event details to decide whether a session is suitable. Telephone support is shown as an alternative route. This is not a real service outcome."
  }
];
const CATEGORIES = ["Mental Wellbeing", "Physical Activity", "Healthy Living", "Social Connection", "Family Support", "Older Adult Support"];
