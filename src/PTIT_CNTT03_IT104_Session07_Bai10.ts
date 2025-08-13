class MenuItem {
  public id: number;
  public name: string;
  public price: number;
  
  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class Table {
  public id: number;
  public capacity: number;
  public available: boolean = true;

  constructor(id: number, capacity: number, available: boolean = true) {
    this.id = id;
    this.capacity = capacity;
    this.available = available;
  }
}

class Reservation {
  public id: number;
  public customerName: string;
  public tableId: number;

  constructor(id: number, customerName: string, tableId: number) {
    this.id = id;
    this.customerName = customerName;
    this.tableId = tableId;
  }
}

class Order {
  public id: number;
  public tableId: number;
  public items: MenuItem[];

  constructor(id: number, tableId: number, items: MenuItem[]) {
    this.id = id;
    this.tableId = tableId;
    this.items = items;
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

class Restaurant {
  public menu: MenuItem[] = [];
  public tables: Table[] = [];
  public reservations: Reservation[] = [];
  public orders: Order[] = [];
  private nextReservationId: number = 1;
  private nextOrderId: number = 1;

  addMenuItem(item: MenuItem): void {
    this.menu.push(item);
    console.log(`Đã thêm món ${item.name} vào menu`);
  }

  addTable(table: Table): void {
    this.tables.push(table);
    console.log(`Đã thêm bàn số ${table.id}`);
  }

  makeReservation(customerName: string, tableId: number): void {
    const table = this.tables.find(t => t.id === tableId);

    if (!table) {
      console.log('Không tìm thấy bàn!');
      return;
    }

    if (!table.available) {
      console.log('Bàn đã được đặt!');
      return;
    }

    table.available = false;
    const reservation = new Reservation(this.nextReservationId++, customerName, tableId);
    this.reservations.push(reservation);
    console.log(`Đã đặt bàn ${tableId} cho khách hàng ${customerName}`);
  }

  placeOrder(tableId: number, items: MenuItem[]): void {
    const table = this.tables.find(t => t.id === tableId);

    if (!table) {
      console.log('Không tìm thấy bàn!');
      return;
    }

    const order = new Order(this.nextOrderId++, tableId, items);
    this.orders.push(order);
    console.log(`Đã đặt món cho bàn ${tableId}`);
  }

  generateBill(tableId: number): number {
    const table = this.tables.find(t => t.id === tableId);

    if (!table) {
      console.log('Không tìm thấy bàn!');
      return 0;
    }

    const tableOrders = this.orders.filter(order => order.tableId === tableId);
    const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);

    table.available = true;

    console.log(`Tổng hóa đơn bàn ${tableId}: ${total}đ`);
    return total;
  }
}

const restaurant = new Restaurant();

const pho = new MenuItem(1, 'Phở', 30000);
const comGa = new MenuItem(2, 'Cơm gà', 25000);
restaurant.addMenuItem(pho);
restaurant.addMenuItem(comGa);

const table1 = new Table(1, 4);
const table2 = new Table(2, 6);
restaurant.addTable(table1);
restaurant.addTable(table2);

restaurant.makeReservation('Nguyễn Văn A', 1);

restaurant.placeOrder(1, [pho, comGa]);

restaurant.generateBill(1);
