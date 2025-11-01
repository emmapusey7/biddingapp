class BiddingApp {
    constructor() {
        this.items = [];
        this.bids = {};
    }

    addItem(item) {
        this.items.push(item);
        this.bids[item.id] = [];
    }

    placeBid(itemId, user, amount) {
        if (!this.bids[itemId]) {
            throw new Error('Item not found');
        }
        this.bids[itemId].push({ user, amount, time: new Date() });
    }

    getHighestBid(itemId) {
        if (!this.bids[itemId] || this.bids[itemId].length === 0) {
            return null;
        }
        return this.bids[itemId].reduce((max, bid) => bid.amount > max.amount ? bid : max);
    }

    getBids(itemId) {
        return this.bids[itemId] || [];
    }
}

// Example usage:
const app = new BiddingApp();
app.addItem({ id: 1, name: 'Antique Vase' });
app.placeBid(1, 'Alice', 100);
app.placeBid(1, 'Bob', 150);

console.log('Highest Bid:', app.getHighestBid(1));
console.log('All Bids:', app.getBids(1));