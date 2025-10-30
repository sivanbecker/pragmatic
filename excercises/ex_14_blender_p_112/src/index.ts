
class Blender {

    constructor(private _speed: number = 0, private _full: boolean = false) {
        console.log('Constructing a Blender !!');
        // this._speed;
        // this._full = false;
        this.assertInvariants();
        console.log('You now have a new Blender.');
    }

    private assertInvariants() {
        if (this._speed < 0 || this._speed > 10) { throw Error('Out of speed range'); }
        if (this._speed > 0 && !this._full) { throw Error('Blender working when empty'); }
        console.log('State if great!!');
    }

    getSpeed(): number {
        return this._speed;
    }

    isFull(): boolean {
        return this._full;
    }
    fill() {
        if (this._full) { throw Error('Cannot fill since already full'); }
        console.log('Filling...');
        this._full = true;
        this.assertInvariants();
    }
    empty() {
        if (!this._full) { throw Error('Cannot empty since already empty'); }
        console.log('Emptiying...');
        this._full = false;
        this.assertInvariants();
    }

    setSpeed(x: number) {
        if (x < 0 || x > 10) { throw Error('Speed range is between 0-10'); }
        if (Math.abs(this._speed - x) > 1) { throw Error('Can only change speed by 1..'); }
        if (!this._full) { throw Error('Can only function when full..'); }
        this._speed = x + 1;
        this.assertInvariants();
    }


}

const myBlender = new Blender();
console.log(`Current Speed ${myBlender.getSpeed()}`);
console.log(`Currently is full ? ${myBlender.isFull()}`);
try {

    myBlender.fill();
    myBlender.setSpeed(10);
    console.log(`Current Speed ${myBlender.getSpeed()}`);
} catch (e) {
    console.log(String(e));
}