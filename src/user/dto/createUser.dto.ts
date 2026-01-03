import{ IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateUserDto{
   @IsString()
    email:string;
    
    @MinLength(6)
    password:string;

    @IsInt()
    @Min(18)
    age:number;
}