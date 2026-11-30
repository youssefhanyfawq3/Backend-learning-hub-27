
// 1️⃣ Types & Variables

    // - Create a `type` called `ItemID` that accepts either a `number` or a `string`.
    type ItemID = number | string;
    // - Create a union type `ItemCategory` containing `"electronics"`, `"books"`, and `"personal"`.
    type ItemCategory = "electronics" | "books" | "personal";
    // - Create an enum `ItemStatus` containing `Lost`, `Found`, and `Returned`.
    enum ItemStatus {
      Lost = "Lost",
      Found = "Found",
      Returned = "Returned",
    }
    // - Create variables using explicit type annotations and type inference.
    const id: ItemID = 1;
    const category: ItemCategory = "electronics";
    const s: ItemStatus = ItemStatus.Lost;
    
//  🎉 finished!                1
// ---------------------------
// 2️⃣ Interfaces & Objects

    /*  Create an interface `LostItem` containing:
        - `id`
        - `name`
        - `category`
        - `status`
        - `description` (optional)
        - `reportedAt` (readonly)   
    */
    interface LostItem {
        id: ItemID;
        name: string;
        category: ItemCategory;
        status: ItemStatus;
        description?: string;
        readonly reportedAt: Date;
    }
    /* Create at least 2 lost items using this interface.*/
    const item1: LostItem = {
        id: 1,
        name: "Laptop",
        category: "electronics",
        status: ItemStatus.Lost,
        description: "Black, Dell, 15 inch",
        reportedAt: new Date(),
    };
    const item2: LostItem = {
        id: "LF-207",
        name: "Student Card",
        category: "personal",
        status: ItemStatus.Lost,
        description: "Blue, Student ID",
        reportedAt: new Date(),
    }
// 🎉 finished!                2
// -----------------------------
// 3️⃣ Functions
    /*
    Write a function `reportItem()` that:
    - Accepts an item name, category, and ID.
    - Has a default value for the item's status.
    - Returns a `LostItem`. 
    */
    function reportItem(name:string, category:ItemCategory, id:ItemID, status:ItemStatus = ItemStatus.Lost): LostItem {
        return {
            id,
            name,
            category,
            status,
            reportedAt: new Date(),
        };
    }


    /* Write another function `findItem()` that accepts an array of items and an ID, and returns the matching item or `undefined`. */
    function findItem(items: LostItem[], id: ItemID): LostItem | undefined {
        return items.find((item) => item.id === id);
    }

// 🎉 finished!                3




// 4️⃣ Arrays & Tuples
    // - Create an array containing the reported items.
    const reportedItems: LostItem[] = [item1, item2];

    // - Create a tuple called `location` containing a building name and a room number.
    const locationOfItem: [string, number] = ["hall-b", 3];

    // - Log the location of the lost item.
    console.log(locationOfItem);

// 🎉 finished!                4


// ----------------------------------------------------------------------------------------


// 5️⃣ Union Types & Type Narrowing
    /*
    - Create a function that accepts an `ItemID`.
    - Use a type guard to check whether the ID is a number or a string.
    - Handle both cases correctly.
     */


    function handleID(id: ItemID): void {
        if (typeof id === "number") {
            console.log(`Item ID is a number: ${id}`);
        } else {
            console.log(`Item ID is a string: ${id}`);
        }
    }

// 🎉 finished!                5


// -----------------------------------------------------------------------------------------------------


// 6️⃣ Generics
    /* Create a generic function called `wrapInResponse<T>()` that takes any value and returns an object containing:
    - `success`
    - `data` 
    */
   function wrapInResponse<T>(data: T): { success: boolean; data: T } {
    return { success: true, data };
   }

    // Use it with a `LostItem` and an array of `LostItem`.
   const singleResponse = wrapInResponse<LostItem>(item1);
    const listResponse = wrapInResponse<LostItem[]>(reportedItems);

// 🎉 finished!                6


// -----------------------------------------------------------------------------


// 7️⃣ Utility Types

        // - Use `Partial<LostItem>` to create an update object.
        const updateData: Partial<LostItem> = {
        status: ItemStatus.Returned,
        description: "Returned to the owner at the main gate",
        };


        // - Write a function that updates an existing item without replacing all its properties.
        function updateItem(item: LostItem, updates: Partial<LostItem>): LostItem {
        return { ...item, ...updates };
        }

// 🎉 finished!                7


// ----------------------------------------------------------------------------------------------



// 8️⃣ Classes & Access Modifiers
        /*Create a class `RescueTeam` that:
        - Has a `readonly` team name.
        - Has a `private` array storing reported items.
        - Has a method to add a lost item.
        - Has a method to display all reported items. 
        */
        class RescueTeam {
            readonly name: string;
            private items: LostItem[];

            constructor(name: string) {
                this.name = name;
                this.items = [];
            }

            addItem(item: LostItem):void{
                this.items.push(item);
            }

            displayItems():void{
                for (const item of this.items){
                    console.log(item);
                }
            }
        }

// 🎉 finished!                8



// --------------------------------------------------------------------------------------------------




// 9🎯 Bonus Challenge
        // - Create a `RescueTeam` instance and add some items to it.
        const rescueTeam = new RescueTeam("Campus Guardians");

        function acceptExternalReport(team: RescueTeam, data: unknown): void {
            if (typeof data !== "object" || data === null) {
                console.log("Invalid report: not an object");
                
            }
            if ("id" in data && "name" in data && "status" in data) {
                team.addItem(data as LostItem); 
            } else {       
                console.log("Invalid report: missing properties");
            }



        }
        













// Demo run
const item3 = reportItem("Student book", "personal", 7);
reportedItems.push(item3);

handleID(1);
handleID("LF-207");

console.log(singleResponse);
console.log(listResponse);

const updatedItem1 = updateItem(item1, updateData);
console.log(updatedItem1);

rescueTeam.addItem(item1);
rescueTeam.addItem(item2);
rescueTeam.addItem(item3);
rescueTeam.displayItems();

const found = findItem(reportedItems, "LF-207");
console.log(found);
const itemsReported = 3;



acceptExternalReport(rescueTeam, item1);        // ✅ valid object → added
acceptExternalReport(rescueTeam, "hello");      // 🚫 string → rejected
acceptExternalReport(rescueTeam, 42);           // 🚫 number → rejected