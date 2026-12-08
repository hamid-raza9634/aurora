export const seedFoods = [
['Crispy Chicken Wings','Starters',850,'Crispy chicken wings served with our signature spicy sauce.','https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=900'],
['Creamy Tomato Soup','Starters',550,'Fresh tomatoes blended with cream and aromatic herbs.','https://images.unsplash.com/photo-1547592180-85f173990554?w=900'],
['Loaded Cheese Fries','Starters',650,'Golden crispy fries topped with melted cheese.','https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900'],
['Caesar Salad','Starters',750,'Fresh lettuce, grilled chicken, parmesan cheese, and Caesar dressing.','https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900'],
['Grilled Chicken Steak','Main Course',1650,'Juicy grilled chicken served with creamy sauce and seasonal vegetables.','https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900'],
['Chicken Alfredo Pasta','Main Course',1450,'Delicious pasta tossed in creamy parmesan sauce.','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900'],
['Aurora Beef Burger','Main Course',1350,'Premium beef patty, melted cheese, fresh vegetables, and house sauce.','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900'],
['Chicken Biryani','Main Course',950,'Aromatic basmati rice cooked with traditional spices and tender chicken.','https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900'],
['Chicken Tikka Platter','Main Course',1550,'Charcoal-grilled chicken served with naan and fresh chutney.','https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900'],
['Margherita Pizza','Main Course',1250,'Classic pizza with mozzarella, tomato sauce, and fresh basil.','https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900'],
['Chocolate Lava Cake','Desserts',750,'Warm chocolate cake with a rich molten chocolate centre.','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900'],
['Classic Cheesecake','Desserts',650,'Smooth and creamy cheesecake with a buttery biscuit base.','https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900'],
['Strawberry Shake','Beverages',550,'Fresh strawberries blended with chilled milk.','https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900'],
['Mint Lemonade','Beverages',400,'Refreshing lemon drink with fresh mint.','https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900'],
['Iced Caramel Coffee','Beverages',650,'Chilled coffee blended with smooth caramel flavour.','https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900'],
['Fresh Orange Juice','Beverages',450,'Freshly squeezed orange juice.','https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900']
].map((x,i)=>({name:x[0],category:x[1],price:x[2],description:x[3],image:i===9?'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900':i===13?'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900':x[4],available:true,featured:i===4||i===5||i===6}));
export const tableSeed = Array.from({length:15},(_,i)=>({number:`T${String(i+1).padStart(2,'0')}`,capacity:i<5?2:i<10?4:i<13?6:8,area:i<10?'Indoor':i<13?'Outdoor':'VIP',active:true}));
export const restaurantDefaults = {name:'AURORA',slogan:'The Art of Fine Dining.',tagline:'Every Meal, A Beautiful Memory.',address:'Main Boulevard, Gulberg III, Lahore, Pakistan',phone:'03054102700',email:'Hamid.webdevv@gmail.com',hours:{weekdays:'12:00 PM – 11:00 PM',weekends:'12:00 PM – 12:00 AM'},description:'Exceptional flavours, thoughtfully prepared and served in an unforgettable setting.'};
