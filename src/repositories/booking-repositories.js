const CrudRepositories=require('@repositories');
const {bookings}=require('@models');
class BookingRepositories extends CrudRepositories{
    constructor(){
        super(bookings);
    }
}
module.exports=BookingRepositories;