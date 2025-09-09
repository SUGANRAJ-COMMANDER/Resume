function Click() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let email = document.getElementById("email").value;
    let place = document.getElementById("place").value;
    let cgpa = document.getElementById("cgpa").value;
    document.getElementById("hname").innerHTML = name;
    document.getElementById("hrole").innerHTML = role;
    document.getElementById("hemail").innerHTML = email;

    let nextSection = document.getElementById("next");
    nextSection.innerHTML = "";
    function addSection(title, values) {
        if (values.length > 0) {
            let span = document.createElement("span");
            span.className = "box";
            let heading = document.createElement("h4");
            heading.innerText = title;
            span.appendChild(heading);
            
            values.forEach(value => {
                let p = document.createElement("p");
                p.innerText = value;
                span.appendChild(p);
            });

            nextSection.appendChild(span);
        }
    }

    function getValuesFromInputs(spanId) {
        let inputs = document.querySelectorAll(`#${spanId} input[type="text"]`);
        return Array.from(inputs).map(input => input.value).filter(value => value.trim() !== "");
    }

    let skills = getValuesFromInputs("skillspan");
    let certifications = getValuesFromInputs("certificatespan");
    let projects = getValuesFromInputs("projectspan");
    
    addSection("EDUCATION", [`Place: ${place}`, `CGPA: ${cgpa}`]);
    addSection("SKILLS", skills);
    addSection("CERTIFICATION", certifications);
    addSection("PROJECTS", projects);
    
    document.getElementById("head").style.display = 'block';

    window.scrollTo({ top: 0, behavior: "smooth" });
}


function addInput(id) {
    let count = document.getElementById(id).value;
    let span = document.getElementById(id + "span");
    function createInputs(count, span, placeholder) {
        for (let i = 0; i < count; i++) {
            let input = document.createElement("input");
            input.type = "text";
            input.className = "in";
            input.placeholder = `${placeholder} ${i + 1}`;
            span.appendChild(document.createElement("br"));
            span.appendChild(input);
        }
    }

    if (count > 0) createInputs(count, span, id.charAt(0).toUpperCase() + id.slice(1));
}

function previewImage(event) {
    let file = event.target.files[0];
    if (file) {
        let reader = new FileReader();
        reader.onload = function(e) {
            let profileSpan = document.getElementById("profile"); 
            profileSpan.innerHTML = "";
            let img = document.createElement("img");
            img.src = e.target.result;
            img.style.width = "100px";
            img.style.height = "100px";
            img.style.borderRadius = "50%";
            profileSpan.appendChild(img);
        }
        reader.readAsDataURL(file);
    }
}