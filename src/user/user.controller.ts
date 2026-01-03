import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUser.dto';

@Controller('user')
export class UserController {
    constructor(private readonly UserService:UserService ){}
    @Post()
    async createuser(@Body() CreateUserDto:CreateUserDto){
        return this.UserService.create(CreateUserDto);

    }
    @Get(':email')
    async getByemail(@Param('email') email:string){
        return this.UserService.getByemail(email);
    }
}
