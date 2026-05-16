var days = [
    {
        name: "Sunday",
        image: "images/bubble-tea.jpg",
        alt: "Bubble Tea for a slow Sunday morning at LargeBuck$",
        color: "#B5D5E8",
        description: "This Sunday the special is <strong>Bubble Tea</strong>. Honestly one of my favorites here. " +
            "The tapioca pearls are chewy and the milk tea is cold and sweet. " +
            "If you have never tried bubble tea before, Sunday is a good day to start.",
        description2: "You can come with friends or by yourself, it doesn't matter. " +
            "It's a nice option for the weekend when you don't want something hot. We have it all day on Sundays."
    },
    {
        name: "Monday",
        image: "images/pumpkin-spice-latte.jpg",
        alt: "Pumpkin Spice Latte to start Monday at LargeBuck$",
        color: "#FF7518",
        description: "Monday is hard for everyone, I think. The special today is the " +
            "<strong>Pumpkin Spice Latte</strong> and it really helps. It has espresso and steamed milk " +
            "with pumpkin and spices like cinnamon. It tastes like fall, which is really nice.",
        description2: "We use real pumpkin in it, not just the flavoring. " +
            "Come try it before your first class or meeting, it makes Monday a little better."
    },
    {
        name: "Tuesday",
        image: "images/drip.jpg",
        alt: "Fresh drip coffee for Tuesday morning at LargeBuck$",
        color: "#8B7355",
        description: "For Tuesday the special is the <strong>Drip Coffee</strong>. " +
            "Sometimes you just need something simple and this is it. " +
            "We make it fresh every morning with good beans. It's strong but not too strong, very smooth.",
        description2: "I think drip coffee is underrated. People always want the fancy drinks " +
            "but this one is really good. Also good if you are in a hurry and need something quick. " +
            "Try it with a muffin too."
    },
    {
        name: "Wednesday",
        image: "images/mocha.jpg",
        alt: "Mocha with chocolate sauce for Wednesday at LargeBuck$",
        color: "#5C3A1E",
        description: "Wednesday special is the <strong>Mocha</strong>! This one is for people who " +
            "like coffee but also like chocolate. It has espresso and chocolate sauce and milk " +
            "with whipped cream on top. It's really good, I recommend it.",
        description2: "The chocolate sauce is made here in the shop. Wednesday is the middle of the week " +
            "and I think you deserve something with chocolate. It's my personal favorite."
    },
    {
        name: "Thursday",
        image: "images/caramel-latte.jpg",
        alt: "Caramel Latte for a sweet Thursday at LargeBuck$",
        color: "#DAA520",
        description: "Thursday is almost Friday so we celebrate a little with the <strong>Caramel Latte</strong>. " +
            "It has espresso, steamed milk, and caramel sauce on top. " +
            "The caramel makes it sweet but not too sweet, very easy to drink.",
        description2: "One more day and then it's the weekend! The caramel latte is good for Thursday " +
            "when you need something nice to keep you going. Every sip has a little caramel in it."
    },
    {
        name: "Friday",
        image: "images/frappaccino.jpg",
        alt: "Frappuccino blended drink to celebrate Friday at LargeBuck$",
        color: "#E91E8C",
        description: "Friday is here and the special is the <strong>Frappuccino</strong>! " +
            "It's a cold blended drink with espresso, milk, and ice, with whipped cream on top. " +
            "Very refreshing and feels like a good reward for finishing the week.",
        description2: "In Colombia when the week ends we like to celebrate a little, and this Frappuccino is good for that. " +
            "You can share it with a friend or keep it to yourself. Enjoy your Friday!"
    },
    {
        name: "Saturday",
        image: "images/cold-brew.jpg",
        alt: "Cold brew coffee for a relaxed Saturday at LargeBuck$",
        color: "#4682B4",
        description: "Saturday special is the <strong>Cold Brew</strong>. We put the coffee in cold water " +
            "for 18 hours so it comes out very smooth and not bitter at all. " +
            "It's strong but it tastes naturally sweet without adding sugar.",
        description2: "Cold brew is perfect for Saturday because you don't need to rush. " +
            "The coffee is already cold so you can take your time with it. " +
            "Good with a little milk or just by itself. Enjoy your weekend!"
    }
];

document.addEventListener("DOMContentLoaded", function () {

    var params = new URLSearchParams(window.location.search);
    var dayIndex;

    if (params.has("day")) {
        dayIndex = parseInt(params.get("day"), 10);
        if (isNaN(dayIndex) || dayIndex < 0 || dayIndex > 6) {
            dayIndex = new Date().getDay();
        }
    } else {
        dayIndex = new Date().getDay();
    }

    var today = days[dayIndex];

    document.documentElement.style.backgroundColor = today.color;

    var img = document.getElementById("coffee-img");
    img.src = today.image;
    img.alt = today.alt;

    document.getElementById("daily-heading").innerHTML = today.name + "'s Coffee Special";
    document.getElementById("daily-description").innerHTML = today.description;
    document.getElementById("daily-description2").innerHTML = today.description2;

    var navList = document.getElementById("day-nav");
    for (var i = 0; i < days.length; i++) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "index.html?day=" + i;
        a.textContent = days[i].name;
        if (i === dayIndex) {
            a.className = "active-day";
        }
        li.appendChild(a);
        navList.appendChild(li);
    }
});
