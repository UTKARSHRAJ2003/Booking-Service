const {Logger}=require('@config');

const {StatusCodes}=require('http-status-codes');

class CrudRepositories{
    constructor(model){
        this.model=model;
    }

    //this create function will help us to create data

    async create(data){
       
            const Response=await this.model.create(data);
            return Response;
    }

    //this distroy function will help us to delete some data

    async destroy(id){
        try{
            const Response=await this.model.destroy({
                where:{
                    id
                }
            });
            return Response;

        }
        catch(error){
            Logger.error('something went wrong when we delete: destroy');
            throw error;
        }
    }

    //  thsi get function will help us to fetch data

    async get(id){
        try{
            const Response=await this.model.findByPk(id);

            // this will handle the error when some is try to fetch the airplane which is not present

            if(!Response){
                throw new AppError('Not able to find the resource', StatusCodes.NOT_FOUND);

            }
            return Response;

        }
        catch(error){
            Logger.error('something went wrong in the crud repo: get');
            throw error;
        }
    }

    async getAll(){
        try{
            const Response=await this.model.findAll();
            return Response;
        }
        catch(error){
            Logger.error('somthing went wrong in crud repo: getAll');
            throw error;
        }
    }

    // update function will update the data

    async update(id,data){
        try{
            const Response=await this.model.update(data,{
                where:{
                    id:id
                }
            })
            return Response;
        }
        catch(error){
            Logger.error('something went wrong in the crud repo:update');
            throw error;
        }
    }


}
module.exports=CrudRepositories;

