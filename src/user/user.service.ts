import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';

interface User {
    id:number;
    email:string;
    password:string;
    age:number;
    createdAt:Date;
}

@Injectable()
export class UserService {
    private users:User[]=[];
    private idCount=1;

    async create(CreateUserDto:CreateUserDto){

        await new Promise((resolve)=>setTimeout(resolve,5000));

        const exists = this.users.find((user)=>user.email=== CreateUserDto.email);

        if(exists){
            throw new ConflictException("Email already esists")
        }

        const user:User={
            id:this.idCount++,
            password:CreateUserDto.password,
            email:CreateUserDto.email,
            age:CreateUserDto.age,
            createdAt:new Date(),
        }
        this.users.push(user)
        const{password,...res}= user;
        return res;

    }
    async getByemail(email:string){
        const user =this.users.find((u)=>u.email===email);
        if(!user){
            throw new NotFoundException("User not found");
        }

        const{password,...rest}=user;
        return rest;
    }
}
