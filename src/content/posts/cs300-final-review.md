---
title: "[CS300] Elements of Software Engineering - Final Review"
date: 2026-12-18
description: "Final exam review notes, one clear section for each topic of the class review"
---

# First Notes
The outline comes from `Class Review.pdf` (lecturer : Nguyen Van Vu), the details come from lecture notes LN01 - LN11. This is the summary of what I need to review, one section per topic of the class review (7 sections). Things marked **(my note)** are *not* on the slides : they are my own reading of the review outline or general knowledge, so double check them.

## Exam info
- **Closed-book**, answer the questions **directly on paper**
- **Time** : `90` minutes
- **Types of questions** :
    - Multiple-choice questions
    - Open-ended questions (define / explain / compare / "why do we need ...")
    - Practice questions : given a **scenario** $\rightarrow$ answer questions about it (write test cases, draw a diagram, rank risks, choose a process ...)
- **Test automation is included** in the final exam (section 7)

## Where the points probably are
| Section | Style of question I expect |
| --- | --- |
| 1. Process models | Compare models, choose the model for a scenario, Scrum / XP vocabulary |
| 2. Project management | Roles, activities, risk exposure calculation, estimation |
| 3. Requirements | Classify requirements (user / system / FR / NFR / domain), use case, "why validate requirements ?" |
| 4. Analysis and design | "Why architecture ?" (Log4j), scalability, coupling, class and sequence diagram |
| 5. V&V | Verification vs validation, static vs dynamic |
| 6. Testing | **Generate test cases** (equivalence partition, path testing), levels, types, concepts |
| 7. Test automation | Goals, approaches, levels, tools (Selenium, Appium, Katalon) |

---

# 1. Software process models

## 1.a What is a software process ? (what, who, when, why)
> A **software process** is a set of activities whose goal is the development or evolution of software.

A process answers four questions : **What** (activities and artifacts) ? **Who** (roles) ? **When** (order, milestones) ? **How** (methods, tools) ?

- **Why** do we need one : *consistency* (repeatable, predictable outcomes), *predictability* (scope, cost, schedule estimates), *quality assurance* (systematic testing, early defect detection), *communication* (shared vocabulary, clear artifacts), *improvement* (measurable, continuously refineable)
- The 4 **generic activities** (Sommerville) : `Specification` (what the system should do, constraints), `Development` (produce the software), `Validation` (check it is what the customer wants), `Evolution` (change it when demands change)
- Typical SDLC phases : planning $\rightarrow$ requirements $\rightarrow$ design $\rightarrow$ implementation $\rightarrow$ testing $\rightarrow$ deployment $\rightarrow$ maintenance

## 1.b What is a software process model ?
> A **simplified representation** of a software process, presented from a **specific perspective**.

Perspectives : *workflow* (sequence of activities), *data-flow* (information flow), *role/action* (who does what).

Two families :
| | Plan-driven (traditional) | Agile (modern) |
| --- | --- | --- |
| Also called | disciplined, document-based, heavy process | light process, tacit knowledge |
| Examples | Waterfall, Spiral, RUP, V-model, CMMI | XP, Scrum, Kanban, Crystal, FDD |
| Strengths | high assurance (safety-critical), large systems, documentation for new staff, everyone follows clear process | embraces change, fast feedback, empowered teams, dynamic environments |
| Weaknesses | documentation overhead, outdated docs, inflexible to change, obstructs innovation | struggles with large / complex projects, safety-critical systems, distributed teams |

## 1.c.i Waterfall (traditional)
- **Sequential** and **linear** : one stage must be **completed** before the next one starts. A stage is completed when a set of criteria (checklist) is met. Going back to the previous stage is possible but expensive
- Development does not start until the requirements are **baselined**
- **Document-driven** : specs act as contracts, formal deliverables at every phase

| Stage | Key deliverables |
| --- | --- |
| Requirements definition | SRS, feasibility report, use cases / user stories, sign-off |
| System and software design (design and analysis) | System design document, DB schema / ER, architecture diagrams, UI wireframes |
| Implementation and unit testing | Source code, unit tests, code review reports |
| Integration and system testing | Test reports, defect logs, performance reports, UAT sign-off |
| Deployment, operation and maintenance | Production system, user manuals, patches, enhancements |

- **Strengths** : simple, clear milestones, strong documentation trail, predictable cost and timeline, good for fixed-scope contracts
- **Weaknesses** : no working software until late, feedback arrives too late, costly to accommodate change, risk concentrated at the end, integration problems found late, customer only involved at the start (SRS) and the end (UAT)
- **Use when** : projects with **stable, clear requirements** (it eliminates the waste of projects)

## 1.c.ii RUP - Rational Unified Process (traditional)
- **Iterative and incremental**, **use-case driven**, **architecture-centric**. Many documents, detailed roles, detailed process
- **4 phases** (time dimension), each with 1 or more **iterations** :

| Phase | Typical iterations | Goal (my note : standard RUP meaning) |
| --- | --- | --- |
| `Inception` | 1 - 2 | scope, business case, feasibility |
| `Elaboration` | 1 - 3 | stable architecture, major risks resolved |
| `Construction` | 2 - 3 | build the product |
| `Transition` | 2 - 3 | deliver to users, deployment, training |

- **One iteration = one cycle of waterfall** (requirements, analysis and design, implementation, testing, deployment), with entry and exit criteria. The iteration is finished when its check points are satisfied. Every iteration produces an **executable build**
- **Workflows (disciplines)** : business modeling, requirements, analysis and design, implementation, testing, deployment + supporting : configuration and change management, project management, environment. So RUP is **2D** : 4 phases $\times$ 9 disciplines (activities overlap with different intensity)
- **Best practices** : develop iteratively, manage requirements, use component-based architectures, model visually (UML), verify quality, control changes

## 1.c (extra) Quick comparison of the plan-driven models
| | Waterfall | V-model | Spiral | RUP |
| --- | --- | --- | --- | --- |
| Type | linear | linear, test paired with each design level | risk-driven loops | iterative, incremental |
| Change | very hard | very hard | easy | moderate to easy |
| Risk management | weak | weak to medium | **strongest** | strong |
| Early software | no | no | prototypes | every iteration |
| Customer involved | start and end | start and end | every loop | every iteration |
| Best for | fixed contracts | safety-critical, regulated | large, high-risk, novel | large OO systems |

- **Spiral** (Boehm) : 4 sectors per loop : objective setting $\rightarrow$ risk assessment (prototypes) $\rightarrow$ development and validation $\rightarrow$ planning of next loop. Waterfall asks "is this phase finished ?", Spiral asks "what is the riskiest unknown right now ?"
- **V-model** : left arm = verification (specify, design), right arm = validation (test). Test cases are written **in the matching design phase** : requirements $\leftrightarrow$ acceptance test, system design $\leftrightarrow$ system test, architecture design $\leftrightarrow$ integration test, module design $\leftrightarrow$ unit test
- **Incremental development** : deliver part of the functionality in each increment, highest priority requirements first
- **CMMI** (CMU SEI) : process **maturity** framework. Staged levels : 1 Performed (initial), 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimizing

## 1.c.iii Agile methods
### The 4 values (Agile Manifesto)
| We value ... | ... over |
| --- | --- |
| **Individuals and interactions** | processes and tools |
| **Working software** | comprehensive documentation |
| **Customer collaboration** | contract negotiation |
| **Responding to change** | following a plan |

"While there is value in the items on the right, we value the items on the left **more**." (12 principles, key ones : early and continuous delivery, welcome changing requirements, deliver frequently, business people and developers work together daily, working software is the primary measure of progress, sustainable pace, simplicity, self-organizing teams, reflect and adjust regularly.)

### Scrum
An agile method with simple practices and rules to develop products incrementally (Schwaber and Sutherland, named after the rugby formation).

| Artifacts | Roles | Activities (ceremonies) |
| --- | --- | --- |
| `Product backlog` : prioritized list of product requirements | `Product Owner` : vision, requirements, plans releases | `Release planning` : prioritize and allocate features to releases |
| `Sprint backlog` : items allocated to the sprint | `Scrum Master` : facilitates Scrum, enforces its principles | `Sprint planning` : set the sprint goal, pick backlog items |
| `Impediments backlog` : issues and problems | `Team` : estimates and implements backlog items | `Daily scrum` : short daily status meeting |
| `Burndown chart` : backlog items completed over time | `Manager` : resources, team building | `Sprint review` : demo the working increment, update backlog |
| `Increment` : working software | | `Retrospective` : improve process (Start / Stop / Continue) |

- **Sprint** = **time-boxed** iteration (1 - 4 weeks), ends with a potentially shippable increment
- **Product backlog vs sprint backlog** : product backlog = everything wanted in the product, owned and prioritized by the PO, evolves. Sprint backlog = the subset the team commits to for *this* sprint, plus its tasks
- **Sprint review** : end of sprint, demo **live software (not slides)**, stakeholders give feedback, PO updates the product backlog (time-box 4 h for a 1-month sprint). **Retrospective** : team only, about process, no blame (3 h for 1-month sprint)

### XP - Extreme Programming
**Philosophy** : take known good practices and push them to the **extreme** (code review is good $\rightarrow$ review all the time = pair programming ; testing is good $\rightarrow$ test all the time ; design is good $\rightarrow$ everybody designs daily = refactoring).

The 12 practices :
1. `Planning game` (customer decides business, developers decide software)
2. `Small releases`
3. `Metaphor` (one shared story of how the system works)
4. `Simple design`
5. `Testing` (unit tests by programmers, functional tests by the customer)
6. `Refactoring` (behavior-preserving design improvement)
7. `Pair programming` (two programmers, one machine)
8. `Collective ownership` (anyone can change any code)
9. `Continuous integration`
10. `40-hour week` (no heroes, never overtime two weeks in a row)
11. `On-site customer`
12. `Coding standards`

### Kanban
Origin : Toyota (Taiichi Ohno), applied to software by David Anderson (~2004). `Kanban board` (To Do / Doing / Done) + `cards` flowing left to right + **limit WIP** (work in progress) + measure `cycle time`. No iterations, no fixed roles : a new item is pulled when one is finished. Four principles : start with what you do now, agree to incremental change, respect current roles, encourage leadership at all levels.

### Agile vs plan-driven : when ?
- Agile works best : **small teams (2 - 20)**, **short iterations (1 - 2 weeks)**, collocated, **non safety-critical**, requirements change often
- Struggles : **large / complex projects**, **safety-critical systems**, distributed teams
- Waterfall vs Scrum : Waterfall = one pass, change is costly, customer at start and end, documents. Scrum = repeated sprints, change welcome, customer every sprint, working software

---

# 2. Software project management

## 2.a Goals
Deliver the software **on time**, **within budget**, **in accordance with requirements**, with **high quality**, and **satisfying the customer**. Software projects are harder to manage because software is *intangible*, *flexible*, the *process is flexible* and projects depend on *human factors*.

## 2.b Roles
| Role | Responsibility (my note : general definitions, the slides only show the team chart) |
| --- | --- |
| `PM` (project manager) | leads the team to achieve project objectives : plans, schedules, estimates, monitors, manages risk and customer relations. "Influencing without authority" : needs persuasion and negotiation |
| `TA` (technical architect) | designs the architecture, takes the key technical decisions and records the rationale |
| `BA` (business analyst) | elicits and documents requirements, bridge between customer and team |
| `Tester` | designs and runs tests, reports defects, tracks quality |
| `Maintainer` | fixes defects, adapts and enhances the software after release |

Example team chart in the slides (20 people) : Project management 3 (PM + team leads), Business analysis 3 (senior BA + junior BAs), Design 4 (TA, designer, UI designer, DBA), Development 10 (backend, frontend, fullstack).
PM skills : technical project management, leadership (motivate, coach, build trust), strategic and business management.

## 2.c Activities
### i. Planning
Planning is **continuous** (starts early, lasts until the end, plans are revised). Agile needs less planning than traditional. Main output : the **Software Development Plan (SDP)** : estimate effort / cost / staff, plan phases and iterations, choose and tailor processes, assign roles, plan training, identify risks. Other plans : testing, configuration management, quality, deployment, risk management, staffing.

**1. Estimation** : *effort* (person-months), *duration*, *staff*, *cost*.
| Approach | Examples |
| --- | --- |
| Experience-based | expert judgment, analogy, work breakdown structure |
| Model-based | COCOMO, function point analysis, use-case points, story points |
| Combination | **Planning poker**, Wideband Delphi |

Planning poker : pick a standard feature (e.g. 5 ideal hours), estimate every other feature **relative** to it using **Fibonacci numbers**, if estimates differ then discuss and re-estimate, repeat until consensus. Benefits : consensus is accurate, shared understanding, exposes unclear requirements.

**2. Scheduling** : "the right people on the right tasks at the right time". Break down tasks, estimate, organize concurrently, minimize dependencies and slack, balance workload. Tools : `Gantt chart` (bars = durations, with dependencies finish-to-start / start-to-start / finish-to-finish / start-to-finish, milestones). `Milestone` = end point of a period, marked by `deliverables`. Challenges : estimation is hard, dependencies, resource constraints, unexpected things (add contingency). **Adding people to a late project makes it later** (communication overhead, extra training).

**3. Task assignment** : match skills and workload to tasks (e.g. with a RACI matrix : Responsible does the work, **A**ccountable owns the outcome (exactly one per task), Consulted two-way, Informed one-way).

### ii. Team building
Make people work together, improve skills and performance, build trust and a cohesive team. Techniques : open communication, team-building opportunities, constructive conflict management, collaborative problem solving and decision making. Tools : colocation, technology, recognition and rewards, training, meetings.

### iii. Human management
Track progress and performance of team members, give feedback, resolve issues, manage conflicts. Skills : conflict management, decision making, emotional intelligence, influencing, leadership.

### iv. Controlling and monitoring
- **Report** : regular progress reports (weekly), status vs plan, burndown / Gantt
- **Problem resolving** : identify $\rightarrow$ investigate and analyze $\rightarrow$ solve $\rightarrow$ validate the solution

### v. Customer collaboration
Customer relations, proposal writing and presentation, change requests, demos and reviews.

### vi. Risk management
> A **risk** is the *probability* that some adverse circumstance will occur (e.g. people leave the team).

Process : **Risk assessment** (identification $\rightarrow$ analysis $\rightarrow$ prioritization) then **risk control** (planning $\rightarrow$ resolution $\rightarrow$ monitoring).

- **5 types of risk** : `Technology`, `People`, `Organisational`, `Requirements`, `Estimation`
- Examples : staff turnover, requirements change, size underestimate, key staff ill, DB too slow, reused components defective

$$
\text{Risk Exposure (RE)} = \text{Probability} \times \text{Loss}
$$

Higher RE = higher priority. Categorical to numerical :
| Probability | Value | Loss | Value |
| --- | --- | --- | --- |
| Unlikely | 10 | Negligible | 10 |
| Seldom | 25 | Insignificant | 25 |
| Occasional | 50 | Moderate | 50 |
| Likely | 75 | Serious | 75 |
| Frequently | 90 | Catastrophic | 90 |

Example : *"Key staff are ill at critical times"* = Occasional $\times$ Serious = $50 \times 75 = 3750$. *"Impossible to recruit staff with required skills"* = Likely $\times$ Serious = $75 \times 75 = 5625$. *"Financial problems cut the budget"* = Seldom $\times$ Catastrophic = $25 \times 90 = 2250$. So rank : recruit (5625) > key staff ill (3750) > budget (2250).

Numerical example (slides) : underestimate staff $20\% \times 2\text{ PM} = 40$ ; experienced staff leaves $15\% \times 2 = 30$ ; cannot recruit on time $10\% \times 2 = 20$ ; customers not supportive $5\% \times 3 = 15$.

**Risk planning strategies** :
| Strategy | Meaning | Example |
| --- | --- | --- |
| Avoidance | reduce the probability the risk arises | replace potentially defective components with bought-in ones |
| Minimization | reduce the impact | reorganize team so people understand each other's jobs (staff illness) |
| Contingency plan | what to do if it arises | briefing for senior management, alert customer of delays |
| Risk transfer | move the risk elsewhere | buy / outsource |
| Buying information | learn more before deciding | prototype, benchmark, investigate buying a faster DB |

**Monitoring** : keep a **top-10 risk list**, review at management meetings, report weekly, watch **risk indicators** (e.g. many change requests = requirements risk, poor morale = people risk, missed schedule = estimation risk).

---

# 3. Software requirements and requirements engineering

## 3.a Software requirements
> A **requirement** is a description of a service the system provides or a constraint on it. It may range from a high-level abstract statement to a detailed functional specification, and serves as the basis for a bid / contract *and* for development.

### i. User requirements vs system requirements
| | User requirements | System requirements |
| --- | --- | --- |
| Level | high-level, abstract | low-level, detailed |
| Written in | **natural language**, tables, diagrams | structured document, models |
| Audience | customers, users (non-technical) | developers, testers, designers |
| Perspective | user needs and expectations | technical, basis for design |
| Tools | **user story**, concept of operations | **use case**, data-flow models, structured specs |

Example (LIBSYS) : *user requirement* "the software must provide a means of representing and accessing external files created by other tools" $\rightarrow$ *system requirements* 1.1 define type of external files, 1.2 each type may have an associated tool, 1.3 each type represented as an icon ...

- `Use case` : description of a set of action sequences an actor performs to get an observable result of value (see 3.b.ii)
- `User story` : "As a *role*, I want *goal* so that *benefit*" + **acceptance criteria** (Given / When / Then). Used by Scrum and XP
- In RUP the documents are the vision document, use-case specifications; in agile : vision, user stories

### ii. Functional vs non-functional requirements
| | Functional (FR) | Non-functional (NFR) |
| --- | --- | --- |
| Describes | **what** the system should do : services, reaction to inputs, behavior in situations | **how well** : properties and constraints on services, or on the development process |
| Example | "The user shall be able to search either all of the databases or a subset" | "Experienced controllers shall use all functions after 2 h of training and make at most 2 errors per day" |

NFR types : **Product** (usability, efficiency / performance, reliability, portability, safety, space), **Organisational** (delivery, implementation, standards), **External** (interoperability, legislative, ethical, privacy).
NFRs can be **more critical than FRs**, and are often stated as vague *goals* ("easy to use"). A good NFR is a **verifiable** requirement with a measure ("2 hours of training, <= 2 errors / day").

### iii. Domain requirements
Come from the **application domain** : new functional requirements, constraints on existing ones, or specific computations (e.g. library system must follow the Z39.50 standard, some documents must be deleted on arrival because of copyright). Problems : *understandability* (expressed in domain language) and *implicitness* (experts do not think of making them explicit).

### Writing good requirements
Use a standard format, consistent language (**shall** = mandatory, **should** = desirable), highlight key parts, avoid jargon. Natural language problems : lack of clarity, requirements confusion (FR and NFR mixed), requirements amalgamation (several in one). Complete and consistent requirements are impossible in practice. The SRS follows IEEE / ISO 29148 and says WHAT, not HOW.

## 3.b Requirements engineering (RE)
RE = the process of establishing the services and constraints. Activities : **feasibility study** $\rightarrow$ **elicitation and analysis** $\rightarrow$ **specification** $\rightarrow$ **validation**, plus **management** throughout (spiral view : repeated loops, from business $\rightarrow$ user $\rightarrow$ system requirements).

### i. Requirements gathering (elicitation) techniques
| Technique | Notes |
| --- | --- |
| **Interview** | closed (prepared questions), open (no agenda), or mixed. Avoid "what do you want ?". Mix open and closed questions, be open-minded |
| **Survey** (questionnaire) | easy to analyze when closed, reaches large populations, quick (Google Forms). Problems : sampling, duplicate responses |
| **Observe** | direct (in the field, think-aloud protocol) or indirect (logs, timers). Reveals what users actually do |
| **Record** | recording interviews, sessions, existing documents, procedures, reports (my note) |

Other : viewpoints (interactor, indirect, domain), **user analysis** and **personas**, scenarios, studying existing systems. Problems of analysis : stakeholders don't know what they want, express needs in their own terms, conflicting requirements, political factors, requirements change.
Activities : discovery $\rightarrow$ classification and organization $\rightarrow$ prioritization and negotiation $\rightarrow$ documentation.

### ii. Analysis and documentation : the use case model
- **Actor** = a *role* an external person / system plays (not an individual). One user may play several roles, many users with the same role = one actor. Actors can use **generalization** (Doctor is a kind of Employee)
- **Use case** = a verb phrase from the actor's point of view ("Checkout order"). Describes **WHAT**, not HOW
- **Flow of events** : one `main (basic) flow` + `alternative flows` (regular variants, odd cases, exceptions). A **scenario** = one specific sequence = an *instance* of a use case (use case : scenario = class : object)
- Relationships :

| Relationship | Between | Meaning |
| --- | --- | --- |
| Association | actor - use case | actor takes part in the use case |
| Generalization | actor - actor, or use case - use case | specialization (Pay by card is a kind of Payment) |
| `<<include>>` | base $\rightarrow$ included | base **always** uses the included behavior (factor out shared behavior). The included case is not complete alone |
| `<<extend>>` | extension $\rightarrow$ base | **optional / conditional** behavior added to the base at an extension point. Base does not know the extension, extension may stand alone |

Memory trick : `include` = mandatory, arrow points to the **included** use case. `extend` = optional, arrow points to the **base**. Example : Checkout order *includes* Verify shipping address, and *is extended by* Apply coupon.

### iii. Requirements validation
Goal : check that the requirements **reflect what the customer really wants**. Checks : **validity, verifiability (testable), consistency, completeness, realism**.
1. **Inspection / review** : systematic manual analysis by analysts, designers, developers, testers (most common technique)
2. **Test-case generation (TDD)** : write tests from the requirements, an untestable requirement is a bad requirement
3. **Prototyping (PoC)** : executable model to check the requirements with users

### iv. Requirements management
Managing **changing** requirements (inevitably incomplete, business changes, better understanding). Change process : `change request` $\rightarrow$ `change analysis and costing` (impact on other requirements) $\rightarrow$ approved ? $\rightarrow$ `change implementation` (update requirements, design, code, tests) or rejected. Use **traceability**.

### v. Why do we need requirements validation ? Why is inspection effective ?
- The **cost of fixing an error grows rapidly** with the phase it is found in (requirements $\ll$ design $\ll$ code $\ll$ test $\ll$ after delivery : a defect found in production can cost ~100x a defect found in requirements, illustrative from Boehm). Errors in requirements propagate to design, code and test
- A wrong or missing requirement means we build the **wrong product** even if it is built correctly (validation, not just verification)
- **Reviews are effective because** : they find defects **early** (before any code exists, no execution needed), need **no running system**, apply to **any artifact**, bring **many viewpoints** (analyst, developer, tester, customer) so conflicts, ambiguity and gaps show up, and they improve communication

---

# 4. Software analysis and design

## 4.a Software architecture
> **Architecture** = the structure of the system : software elements, their externally visible properties and the relationships among them (Bass). *Architectural design* is the **process**, the *software architecture* is its **output** (document).

Architectural design links **requirements engineering** and **design** : decompose the system $\rightarrow$ identify components and their communication $\rightarrow$ make design decisions with rationale $\rightarrow$ document. Representation : block diagram (boxes and lines), good for stakeholders and planning.

### i. Why do we need an architecture ? (the Log4j question)
Three official reasons : **stakeholder communication**, **system analysis** (can it meet the NFRs ? future extensions), **large-scale reuse**.

**(my note)** The Log4j hint : *Log4Shell* (CVE-2021-44228, December 2021) was a remote-code-execution flaw in the logging library Log4j, which was embedded in thousands of products, and many teams did not even know they used it. Why architecture matters here :
- an explicit architecture / component view tells us **what components and dependencies we have** and where each one runs, so we can find the affected parts quickly
- **loose coupling / replaceable components** : a bad component can be patched or swapped locally without redesigning everything
- **layering and isolation** : keep critical assets in inner layers, limit what a component may do (least privilege), so one flawed component cannot compromise the whole system
- decisions and rationale are documented, so impact analysis is possible

### ii. Scalability : horizontal vs vertical scale (my note : not on the slides)
| | Vertical (scale **up**) | Horizontal (scale **out**) |
| --- | --- | --- |
| How | bigger machine : more CPU, RAM, disk | **more machines** behind a load balancer |
| Pros | simple, no code change | near-linear capacity, fault tolerance, no single point of failure |
| Cons | hardware limit, expensive, single point of failure | needs stateless / distributable design, data consistency, more complexity |

### iii. Architecturally critical requirements
The **NFRs that drive the architecture** (performance, security, safety, availability, maintainability ...). Architecture decides how well they are met :
| NFR | Architectural strategy |
| --- | --- |
| Performance | localize critical operations, **minimize communication**, use **large-grain** components |
| Security | **layered** architecture, critical assets in the **inner layers** |
| Safety | localize safety-critical features in few sub-systems |
| Availability | **redundant** components, fault tolerance |
| Maintainability | **fine-grain, replaceable** components |

**Conflicts** : large-grain $\uparrow$ performance but $\downarrow$ maintainability ; redundant data $\uparrow$ availability but security is harder ; localizing safety features means more communication so $\downarrow$ performance.

## 4.b Architectural design
### i. Based on requirements to form the architecture
Identify the architecturally significant (critical) requirements $\rightarrow$ ask the design questions (generic architecture available ? how is it distributed ? which styles ? how is it decomposed ? control strategy ? how evaluated and documented ?) $\rightarrow$ record each decision with : **issue, decision, assumptions, rationale, alternatives, implications**.
Example : issue = must be maintainable, decision = three-tier architecture with an OO language, rationale = each tier can change without affecting the others, alternatives = MVC, SOA, n-tier.

### ii. How does the architecture affect performance ?
By how components are cut and how much they talk to each other : fewer, larger components and localized critical operations reduce inter-component communication (network calls, serialization) and so improve performance. Many layers or fine-grain components add communication overhead and hurt it. Distribution (client-server, horizontal scaling) can raise throughput.

### iii. Loosely coupled vs tightly coupled
| | Loosely coupled | Tightly coupled |
| --- | --- | --- |
| Dependencies | few, through well-defined **interfaces** | many, direct knowledge of the other component's internals |
| Change | local, changing one rarely affects others | ripple effect |
| Reuse, testing, replacement | easy | hard |
| Cost | extra communication / indirection | fast, simple, but fragile |

Good design : **high cohesion inside** a component, **low coupling between** components.

### iv. Fine-grained vs coarse-grained components
| | Fine-grained | Coarse-grained |
| --- | --- | --- |
| Size | many small components | few large components |
| Good for | **maintainability**, reuse, flexibility | **performance** (less communication) |
| Cost | more communication, more complex deployment | harder to change, less reusable |

### Architectural styles (reusable solution to a common architectural problem, high-level, unlike a *design pattern* which is micro-architecture)
| Style | Idea | Pros | Cons |
| --- | --- | --- | --- |
| `Layered` | layers each providing services, change in a layer affects only the adjacent one | separation of concerns, reuse | performance (many layers), inflexible communication |
| `Client-server` | servers provide services, clients call them over a network | easy distribution, easy to add servers | no shared data model, redundant management, no central registry |
| `Repository` | shared central data store | efficient sharing of large data, central backup / security | agree on one data model, hard to evolve and distribute |
| `Pipes and filters` | filters transform data, pipes carry it | transformation reuse, simple, easy to add filters | common data format, bad for event-based interaction |
| `MVC` | Model - View - Controller | separates UI, logic, data | |
| `Broadcast / event` | subsystems register interest in events | integrates distributed subsystems | no guarantee if / when an event is handled |
| `Interrupt-driven` | handler per interrupt type | fast response (real-time) | complex, hard to validate |
| `Main program + subroutines` | top-down control hierarchy | simple, sequential systems | |

Also : **agentic architectures** (single-agent, multi-agent : vertical = leader agent (single point of failure), horizontal = peers (coordination is hard), hybrid).

## 4.c Detailed design (low-level design)
### i. High-level design vs detailed design
| | High-level design | Detailed (low-level) design |
| --- | --- | --- |
| Question | how is the system decomposed ? | how does each component work internally ? |
| Output | architecture, components, interfaces, styles, deployment | classes, attributes, operations, algorithms, interactions |
| Notation | block diagram, **C4** (context, container, component) | **UML class diagram**, sequence diagram, C4 level 4 (code) |

**C4 model** (Simon Brown, 4 zoom levels) : 1 `Context` (system, users, external systems), 2 `Containers` (separately running apps and data stores : web app, API, DB, **not** a Docker container), 3 `Components` (inside one container), 4 `Code` (classes). Levels 1 - 3 are usually enough. C4 = big picture, UML = detail.

### ii. Class diagram (static structure)
- Class box has 3 compartments : **name / attributes / operations**. Visibility : `+` public, `-` private, `#` protected, `~` package. Attribute `name : Type`, operation `name(param : Type) : Return`. Abstract classes / operations in *italics* or `<<abstract>>`, interface `<<interface>>` (lollipop notation)
- **Relationships** :

| Relationship | Notation | Meaning | Example |
| --- | --- | --- | --- |
| Dependency | dashed line, open arrow | one class **uses** another (weakest) | Patient uses Prescription as a parameter |
| Association | solid line | objects are connected, can have name, roles, **multiplicity** | Person works for Company |
| Aggregation | hollow diamond at the whole | weak whole-part, parts can be shared and outlive the whole | Faculty - Lecturer |
| Composition | **filled** diamond at the whole | strong whole-part, part's **lifetime bound** to the whole | University - Faculty |
| Generalization | solid line, hollow triangle | "is a kind of", inheritance | Doctor is an Employee |
| Realization | dashed line, hollow triangle | class implements an interface | Doctor realizes Diagnosis |

- **Multiplicity** : `1` exactly one, `0..1` optional, `*` or `0..*` zero or more, `1..*` one or more, `m..n`
- Finding classes : look at the nouns users talk about (classes), what each *knows* (attributes), what each *does* (operations) = its responsibilities. Group classes in packages, show only what matters

### iii. Sequence diagram (dynamic behavior : who sends which message to whom, in what order) **(my note : not detailed on the slides)**
- **Lifelines** (vertical dashed lines, one per object / actor), **messages** (horizontal arrows : synchronous = solid arrow, return = dashed arrow), **activation bars** (when an object is active), time flows **downwards**
- Fragments : `alt` (if / else), `opt`, `loop`
- Used for : detailing one **use case scenario**, deriving **test cases** (messages give operations and parameters), and the C4 *dynamic* diagram

```
Customer      WebApp          OrderService       PaymentAPI
   |  checkout()  |                |                 |
   |------------->|  createOrder() |                 |
   |              |--------------->|   charge(card)  |
   |              |                |---------------->|
   |              |                |<- - - - - - - - | ok / declined
   |              |<- - - - - - - -|                 |
   |<- - - - - - -| confirmation   |                 |
```

---

# 5. Software verification and validation (V&V)

## 5.a Verification vs validation
| | Verification | Validation |
| --- | --- | --- |
| Question | "Are we building the product **right** ?" | "Are we building the **right** product ?" |
| Checks | software **conforms to its specification** (work product vs previous stage) | software **does what users really need** |
| Examples | reviews, inspections, static analysis, unit / integration tests | acceptance, usability, beta testing, prototypes |

### i. Why do we need both ?
A product can **perfectly match a wrong specification** (verified but not valid), or satisfy needs while violating the spec. Verification alone cannot find a misunderstood requirement ; validation alone finds problems late and cannot show conformance. V&V is applied at **every stage** of the life cycle, and has two goals : **discover defects**, and **assess whether the software is useful and usable** (establish confidence). The confidence needed depends on software purpose, user expectations and the marketing environment.
Also remember : testing shows the *presence* of defects, **never their absence** (Dijkstra).

## 5.b Techniques
| | Static (no execution) | Dynamic (execution) |
| --- | --- | --- |
| Techniques | **Review / inspection** of artifacts (requirements, design, code), **static analysis** (tools parse source code) | **Testing** with test data, **dynamic analysis** (instrumented run) |
| Applicable to | any artifact (requirements, architecture, design, code) | only something **executable** (prototype, program) |
| Finds | logic errors, standard violations, anomalies, unreachable code, uninitialized variables | actual failures, memory leaks, races, performance problems |
| Limits | false positives, no runtime-only problems | only covers the paths that were executed |

**Inspection and testing are complementary, not opposing.**

### i. Static : review (artifacts, work products)
Program inspection = formalized review explicitly for **defect detection**. Process : planning $\rightarrow$ overview $\rightarrow$ individual preparation $\rightarrow$ inspection meeting $\rightarrow$ rework $\rightarrow$ follow-up. Roles : `Author`, `Inspector`, `Reader`, `Scribe`, `Moderator`. Driven by a **checklist** (e.g. is each loop certain to terminate ? are all cases in a switch handled ?).

### ii. Static : analysis (code analysis)
Stages : control flow, data use (uninitialized variables), interface, information flow, path analysis. Very valuable for weakly typed languages (C), less cost-effective for strongly typed (Java, C#). A **supplement**, not a replacement, for inspections. Tools : SonarQube, Semgrep, CodeQL (SAST).

### iii. Dynamic : testing and dynamic analysis
Testing = running with test data (see section 6). Dynamic analysis = instrument and observe : coverage analysis (gcov, JaCoCo), memory error detection (Valgrind, AddressSanitizer), profiling, fuzzing, concurrency checking (ThreadSanitizer).

### iv. Test-driven development and model-driven development
- **TDD** : red (write a failing test) $\rightarrow$ green (minimum code to pass) $\rightarrow$ refactor. Gives testable design and a regression suite
- **Model-driven development** : build models (UML) first, then generate / derive code and tests from the models (my note)

**Testing vs debugging** : testing *establishes the existence* of defects (developers, testers, customers) ; debugging *locates and repairs* them (mainly developers).

---

# 6. Software testing

## 6.a Levels of testing
| Level | Object | Done by | Finds |
| --- | --- | --- | --- |
| **Unit** (component) | functions, methods, classes | developers | logic errors, wrong calculations |
| **Integration** (part of system testing) | interfaces between components | developers / testers | interface mismatch, wrong data format, timing |
| **System** | the whole integrated system | independent test team | missing / wrong functions, NFR failures |
| **Release testing** (part of system testing) | the release candidate, black-box, before distribution | team not involved in development | requirements not met |
| **Acceptance** | the system in its business context | customers / users | does not fit business needs |

- **Unit tests are** : fast, isolated (test doubles), repeatable, self-checking, automated
- **Integration strategies** : `big-bang` (all at once, hard to localize failures), `top-down` (needs **stubs** = fake called components), `bottom-up` (needs **drivers** = fake callers), `sandwich` (both). Interface errors : misuse, misunderstanding, timing
- **Acceptance** : UAT, operational acceptance, contractual / regulatory, **alpha** (at the developer's site) and **beta** (early release at users' site)

## 6.b Types of testing
- **Functional** : what the system does (features, business rules, workflows). Basis : requirements, use cases
- **Non-functional** : how well it works :
    - **Performance** : response time (p95), throughput, scalability
    - **Load** (expected peak), **stress** (beyond capacity), **spike** (sudden burst), **soak / endurance** (long run, memory leaks). Tools : JMeter, k6, Locust
    - **Usability** : task success, time on task, error rate, SUS score
    - **Security** : vulnerabilities, authentication, access control (OWASP Top 10). SAST (source) / DAST (running app) / SCA (dependencies)
    - Also reliability, compatibility, accessibility (WCAG), privacy
- **Black-box** (from spec) vs **white-box** (from code structure) vs **experience-based** (error guessing, exploratory)

## 6.c Techniques (kinds of testing)
| Technique | Question | Scope | When |
| --- | --- | --- | --- |
| **Regression** | did the change **break** something that worked ? | broad : full or risk-selected suite | after every change / merge, automated in CI |
| **Smoke** | is the build stable enough to test at all ? | broad but shallow : critical paths only | every new build / deployment |
| **Sanity** | does this fix / feature work ? | narrow : changed area | after a small change or bug fix |
| **Ad-hoc** | find defects by free, unplanned, unscripted testing (my note) | whatever the tester explores | when little time, to complement scripted tests |
| Confirmation (re-test) | is *this specific defect* fixed ? | one defect | after a fix |

Regression vs confirmation : confirmation checks the defect is fixed, regression checks that **nothing else** broke.

## 6.d Concepts
| Concept | Meaning |
| --- | --- |
| **Test plan** | scope, objectives, items, approach, entry / exit criteria, environment, roles, schedule, risks, deliverables (IEEE 829, ISO 29119-3) |
| **Test case** | preconditions + inputs + steps + **expected result** (+ postconditions) that checks one test condition. One case = one verdict |
| **Test steps** | the ordered actions of a test case |
| **Test data** | inputs prepared for the test : valid, invalid, boundary values, volume data |
| **Test results** | actual result and status : Pass / Fail / Blocked / Not run |
| **Defect** (bug) | a fault found by a test. Lifecycle : New $\rightarrow$ Assigned $\rightarrow$ Open $\rightarrow$ Fixed $\rightarrow$ Retest $\rightarrow$ Verified $\rightarrow$ Closed (or Reopened / Rejected / Deferred). Report : title, environment, steps, expected vs actual, severity / priority, evidence |
| **Test oracle** | the source of the expected result (spec, previous version, properties) |

Error $\rightarrow$ fault $\rightarrow$ failure : a human **error** introduces a **fault** (bug) in a work product, which may cause a **failure** when run with the triggering input.
Test case template : `ID | Title | Requirement | Preconditions | Test data | Steps | Expected result | Actual / status`. **Write the expected result before running the test.**

### Test coverage
| Coverage | Meaning |
| --- | --- |
| **Code coverage** | how much of the code the tests execute : `statement` (every statement), `branch` / decision (every decision both TRUE and FALSE), `condition`, `MC/DC` (each condition independently flips the outcome, $n+1$ tests) |
| **Function coverage** | how many functions / methods were called |
| **UI coverage** | how many screens, elements, UI states were exercised |
| **Path coverage** | every path entry $\rightarrow$ exit (infinite with loops) |
| Requirements coverage | every requirement has at least one test (traceability matrix) |

Strength : `path` $\ge$ `MC/DC` $\ge$ `condition/decision` $\ge$ `branch` $\ge$ `statement`. Coverage shows what is **not** tested, it never proves correctness (100 % coverage with no assertions finds nothing).

## 6.e Techniques to generate test cases
### i. Requirement-based test cases
Every requirement is testable and gets **its own tests**. For each use case : main flow + each alternative / exception flow = at least one scenario, then add concrete data. (Example ATM withdraw : basic flow, wrong PIN then correct, insufficient balance, ATM out of cash, 3 wrong PINs = card retained.)

### ii. Equivalence partitioning (+ boundary value analysis)
- Split inputs into **partitions** where the program behaves the same, test **one representative per partition**. Include **valid and invalid** partitions. Test each invalid partition **separately** (avoid fault masking)
- **BVA** : defects cluster at edges (off-by-one). **2-value** BVA = boundary + closest neighbor in the other partition, **3-value** BVA = boundary + both neighbors. Only for ordered partitions (numbers, lengths, dates)
- Example : age 18 - 60 inclusive. Partitions : `< 18` (invalid), `18..60` (valid), `> 60` (invalid). BVA : 17, 18, 59 (3-value only), 19 (3-value only), 60, 61

> **Worked example (from the review) : registration with a username of at least 8 characters and at least 1 special character**
>
> *Assumptions (state them !)* : special character = anything that is not a letter or digit ; no maximum length ; spaces not allowed.
> Two conditions : **length** (`< 8` invalid, `>= 8` valid) and **special char** (`none` invalid, `>= 1` valid). Valid only when both hold.

| # | Partition / boundary | Username | Expected |
| --- | --- | --- | --- |
| 1 | valid : length 8 (boundary) with special | `abcdefg!` | accepted |
| 2 | valid : longer (typical) with special | `john_doe@2026` | accepted |
| 3 | valid : length 9 (boundary + 1) | `abcdefgh#` | accepted |
| 4 | invalid length : 7 chars (boundary - 1) with special | `abcdef!` | rejected, message about length |
| 5 | invalid length : 1 char | `!` | rejected |
| 6 | invalid length : empty | `` (empty) | rejected, "required" |
| 7 | invalid special : length 8, no special (boundary) | `abcdefgh` | rejected, message about special char |
| 8 | invalid special : long, letters and digits only | `abcdefgh12345` | rejected |
| 9 | both invalid : short and no special | `abc` | rejected (both messages or at least one) |
| 10 | only special chars, length >= 8 | `!!!!!!!!` | accepted (assumption : no letter required) |
| 11 | contains a space | `abc def!!` | rejected (assumption) |
| 12 | null / only spaces | `        ` | rejected |

Case 9 is the only one that combines two invalid partitions : keep the others single-fault so the failing reason is clear. If the spec says nothing about cases 10 - 12, write the assumption next to the test.

### iii. Path testing (white-box) : "given a snippet, write test cases to cover all paths"
Steps : **1)** draw the **control flow graph** (nodes = statements / blocks, edges = control transfer, decision nodes = `if`, `while`, `switch`) $\rightarrow$ **2)** compute **cyclomatic complexity** $\rightarrow$ **3)** list the **independent (basis) paths** $\rightarrow$ **4)** pick inputs for each path $\rightarrow$ **5)** mark infeasible paths.

$$
V(G) = E - N + 2 = P + 1 = \text{number of regions}
$$

where $E$ = edges, $N$ = nodes, $P$ = binary decision nodes. Risk guide : 1 - 10 simple, 11 - 20 moderate, 21 - 50 complex, > 50 untestable (refactor). With **loops**, the number of paths is unbounded : test basis paths, then loop with 0, 1, 2, typical and maximum iterations.

> **Example from the slides**
> ```c
> int f(int i, int j) {
> [1]  if (i == 10) {
> [2]      /* code A */
>      } else {
> [3]      if (j == 5) {
> [4]          /* code B */
>          } else {
> [5]          /* code C */
>          }
>      }
> [6]  /* code D */
>      if (i == 10)
> [7]      return j;
>      else
> [8]      return i;
> [9]  return i + i;   // unreachable
> }
> ```
> $N = 9$, $E = 11$, so $V(G) = 11 - 9 + 2 = 4$ (3 decisions + 1). Basis paths :

| Path | Nodes | Test (i, j) | Feasible ? |
| --- | --- | --- | --- |
| P1 | 1-2-6-7-9 | (10, 0) | yes |
| P2 | 1-3-4-6-8-9 | (1, 5) | yes |
| P3 | 1-3-5-6-8-9 | (1, 0) | yes |
| P4 | 1-2-6-8-9 | none | **no** : `i == 10` is tested twice, if it is true the first time it is true again |

3 tests are enough. Also a code review finding : `return i + i` is dead code, so 100 % statement coverage is impossible.

> **Worked example : coverage by hand**
> ```python
> def grade(score):
> [1]  if score < 0 or score > 100:
> [2]      return "invalid"
> [3]  if score >= 80:
> [4]      return "A"
> [5]  elif score >= 50:
> [6]      return "Pass"
>      else:
> [7]      return "Fail"
> ```
> Tests `grade(90)` and `grade(60)` : statements run = [1] [3] [4] [5] [6] = 5 of 7 = **71 %**. Decision outcomes (3 decisions $\times$ 2 = 6) covered : D1 false, D3 true, D3 false, D5 true = **4 of 6 = 67 %** (the lecture slide prints 50 %, I get 4 of 6 by hand, so recheck this on the slide). Add `grade(-5)` (D1 true, reaches [2]) and `grade(30)` (D5 false, reaches [7]) $\rightarrow$ **100 % statement and branch**. Condition coverage of line [1] : `-5` (T, F), `150` (F, T), `90` (F, F). $V(G) = 3 + 1 = 4$.

### Other black-box techniques (good to know)
- **Decision table** : conditions $\times$ actions, one test per rule ("-" = don't care collapses rules). **State transition** : cover all states / transitions (e.g. ATM PIN : 3 wrong tries). **Pairwise** : every pair of parameter values appears once (18 combinations $\rightarrow$ 9 tests). **Use-case / scenario testing**. **Error guessing** (null, 0, empty, leap year, double submit), **exploratory** testing

### iv. Ad-hoc testing and v. Smoke testing
See 6.c. Ad-hoc = unplanned and unscripted, relies on tester's experience (errors can be hard to reproduce, so write notes). Smoke = quick critical-path check of every new build, "does it even start ?", failing smoke = reject the build.

### Test quality and the 7 principles
- Principles : testing shows presence of defects, **exhaustive testing is impossible** (so prioritize by risk), **early testing** saves money (shift left), defects **cluster**, **pesticide paradox** (repeated tests find fewer bugs), testing is **context dependent**, absence-of-defects fallacy
- **Mutation testing** : inject small faults (mutants), a test that fails *kills* the mutant. Mutation score = killed / (total $-$ equivalent). Good coverage with weak assertions has a low score. **Flaky tests** pass and fail on the same code (timing, order dependency, randomness, network)
- Risk-based : priority = likelihood $\times$ impact

---

# 7. Test automation (included in the final exam !)

## 7.a Goals
- **Reduce time and cost** of repeated testing (regression and smoke every build)
- **Fast feedback** on every commit : essential for CI/CD and DevOps
- Make possible what manual testing cannot (load tests, 1000 data rows)
- Consistency and repeatability, more coverage, tests as living documentation
- **Not everything** : *automate* regression and smoke suites, stable high-risk and frequently used flows, data-driven checks, API tests. *Keep manual* : exploratory, usability, look-and-feel, one-off checks, features whose UI changes every sprint

## 7.b Approaches of test automation
(my note : the slides show these approaches, the names are the standard ones)
| Approach | Idea | Example |
| --- | --- | --- |
| **Record and playback** | record user actions, replay | Katalon Studio. Quick start but brittle, a recording **without verification is not a test** |
| **Scripted** (code-based) | write test code in a framework | JUnit, pytest, Cypress, Selenium |
| **Data-driven** | same test, many data rows (CSV, fixtures, parametrized tests) | `@pytest.mark.parametrize`, `@ParameterizedTest`, login test with 3 credential rows |
| **Keyword-driven** | tests built from reusable keywords / steps | Katalon keywords, Robot Framework |
| **BDD** | Given - When - Then in plain language bound to code | Cucumber, behave |
| **TDD** | write the failing test first | red $\rightarrow$ green $\rightarrow$ refactor |
| **AI-assisted** | self-healing locators, generated tests, visual AI | Healenium, Applitools, Playwright test agents |

Good automated tests are : fast, isolated, repeatable, self-checking, automated. Select elements by stable `data-test` attributes, never `sleep()` (use auto-wait), keep tests independent.

## 7.c Levels and the test automation pyramid
| Level | What is automated | Tools |
| --- | --- | --- |
| **Unit testing** | functions, classes in isolation (mocks / stubs) | JUnit, pytest, Jest, xUnit |
| **Integration testing** | interfaces, **API / service** tests | Postman, REST Assured, pytest + requests |
| **System testing** | end-to-end through the **UI** | Selenium, Cypress, Playwright, Katalon, Appium (mobile) |

**Pyramid** : many unit tests (fast, cheap, stable) $\rightarrow$ some integration / API tests $\rightarrow$ few UI end-to-end tests (slow, costly, brittle). The **ice-cream cone** (mostly manual and UI tests, few unit tests) is the anti-pattern : slow feedback, fragile. Fix : push checks down the pyramid.

## 7.d Tools
| Tool | What it is | Remember |
| --- | --- | --- |
| **Selenium** (WebDriver) | browser automation library, W3C WebDriver | **web apps**, all major browsers, many languages (Java, Python, C#, JS), huge ecosystem, no built-in test runner or reports |
| **Appium** | open-source automation for **mobile apps** (Android, iOS, native / hybrid), built on the WebDriver idea | **mobile**, same WebDriver protocol so Selenium skills transfer |
| **Katalon Studio** | **low-code** IDE built on Selenium and Appium | record and playback + scripts (Groovy / Java), Object Repository, data-driven test data, reports, covers **web + API + mobile + desktop**, good for mixed-skill QA teams |
| Cypress | JS framework running in the browser | fast, time-travel debugging, auto-wait, developers testing their own web app |
| Playwright | Microsoft, Chromium / Firefox / WebKit | auto-wait, parallel, multi-tab, test agents |
| JUnit / pytest | unit test frameworks | fixtures, parametrize, coverage plugins (JaCoCo, pytest-cov) |
| JMeter / k6 / Locust | performance and load | load, stress, spike |

Selenium vs Appium in one line : **Selenium = web browsers, Appium = mobile apps**. Katalon = a low-code layer over both.
Lab 2 example : SauceDemo with Cypress or Katalon : login ok (6 products), locked-out user error, add 2 products (cart badge = 2), checkout ("Thank you for your order!"), data-driven login with 3 rows.

## 7.e Short note : AI in testing (LN09 + LN11)
AI **proposes**, humans + tools **verify** : test ideas from user stories (EP / BVA / error guessing), unit test generation, self-healing locators, visual AI, failure triage, AI oracles. Risks : hallucinated APIs, tests that lock in current bugs, weak assertions (high coverage, low mutation score), non-determinism. **Shared-assumption trap** : if the AI writes both code and tests from a misread requirement, tests pass but the software is wrong, so derive tests from the *requirements*, not from the code, and keep a human reviewer.

---

# Practice : scenario questions (try before reading the answers)

**Q1. A hospital wants a system whose requirements are fixed by law and must be fully documented, the team is 40 people. Which process model ?**
> Plan-driven : Waterfall (or V-model, since safety-critical / regulated) because requirements are stable, documentation and sign-offs are required, and the team is large. Agile struggles with large, safety-critical, document-heavy projects. If requirements were unclear or changing, Scrum / RUP / Spiral instead.

**Q2. A startup of 5 people builds a mobile app, requirements change every week. Which process ? Name the Scrum roles and ceremonies you would use.**
> Scrum (or Kanban) : small team, short iterations, change welcome. Roles : Product Owner, Scrum Master, Team. Ceremonies : sprint planning, daily scrum, sprint review, retrospective (+ release planning). Artifacts : product backlog, sprint backlog, burndown chart.

**Q3. Three risks : R1 "key developer leaves" (Occasional, Serious), R2 "requirements change a lot" (Likely, Moderate), R3 "cloud outage" (Seldom, Catastrophic). Rank them and give a mitigation for the top one.**
> RE(R1) = 50 x 75 = 3750 ; RE(R2) = 75 x 50 = 3750 ; RE(R3) = 25 x 90 = 2250. R1 = R2 > R3 (tie at the top, break it by impact on the schedule). Mitigation for R1 : minimize with pair programming / knowledge sharing and documentation ; contingency : a trained backup developer. R2 : traceability, short iterations.

**Q4. Classify : (a) "The system shall respond to a search in under 2 s for 95 % of requests." (b) "The user shall be able to reset the password by email." (c) "Medical records must be stored according to HIPAA." (d) "The app shall be easy to use."**
> (a) non-functional (performance, **verifiable**), system requirement. (b) functional, user requirement (can become a user story). (c) domain requirement (external / legislative). (d) a vague goal, not verifiable : rewrite it with a measure.

**Q5. Include or extend ? "Checkout" always needs "Verify shipping address", and may offer "Apply coupon".**
> Verify shipping address = `<<include>>` (mandatory, shared, arrow from Checkout). Apply coupon = `<<extend>>` (optional, conditional, arrow from Apply coupon to Checkout).

**Q6. Why is a layered architecture good for security but bad for performance ?**
> Critical assets sit in inner layers, accessed only through the layers around them (defence in depth, one place for checks). But every request crosses many layers (more communication and overhead). Conflict between NFRs : security vs performance.

**Q7. A test suite has 100 % branch coverage but a mutation score of 40 %. What does it mean ?**
> Tests execute every branch but their **assertions are weak** (or missing) : mutants at boundaries (`>=` to `>`) survive. Add boundary tests (BVA) and stronger assertions.

**Q8. Write test cases for "discount : orders of 1,000,000 VND or more get 10 % off, orders below get none, negative totals are invalid".**
> Partitions : `< 0` (invalid), `0 .. 999,999` (no discount), `>= 1,000,000` (10 %). BVA : -1, 0, 999,999, 1,000,000, 1,000,001. Representatives : -500 (error), 500,000 (no discount), 2,000,000 (200,000 off). 

**Q9. Your teammate wants to automate everything, including usability testing. Comment.**
> Automation pays off for repeated, stable, high-risk, data-heavy tests (regression, smoke, API, load). Usability, exploratory and one-off tests need a human, and UI tests on a UI that changes every sprint are expensive to maintain. Follow the pyramid : mostly unit tests, some API tests, few UI tests.

**Q10. Verification or validation ? (a) Code review against the design document. (b) Customer tries the beta release.**
> (a) verification (checks against the spec / previous stage, static). (b) validation (does it satisfy real needs, dynamic).

---

# Last-minute checklist
- [ ] Definitions : software process, process model, risk, requirement, architecture, verification, validation, test case, test oracle, regression / smoke / sanity
- [ ] Waterfall stages, RUP 4 phases, Scrum (roles, artifacts, ceremonies), XP 12 practices, Kanban WIP
- [ ] Agile 4 values, when agile is good or bad
- [ ] Risk exposure = probability $\times$ loss, the 5 strategies
- [ ] User vs system, FR vs NFR vs domain, **verifiable NFR**, why validate requirements
- [ ] Include vs extend, class diagram relationships and multiplicity
- [ ] NFR $\rightarrow$ architecture strategy and the conflicts, coupling, granularity, scale up vs out
- [ ] Verification vs validation, static vs dynamic, inspection process
- [ ] Equivalence partitions + BVA on a concrete spec, CFG + $V(G)$ + basis paths, statement vs branch coverage
- [ ] Test automation : goals, pyramid, what to automate, Selenium vs Appium vs Katalon

Sources : `Class Review.pdf`, LN01 - LN11 (Nguyen Van Vu, FIT HCMUS), Sommerville *Software Engineering* 10th ed., Waterfall-vs-Spiral-RUP-V-Model slides.
