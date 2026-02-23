import { Controller, Get, HttpCode, HttpStatus, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, Query, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Request, Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /*@Get()
  fetchReq(@Req() req: Request) {
    console.log(req);
    return null;
  }*/

  /*@Get()
  fetchReq(@Req() req: Request, @Res() res: Response) {
    const {id} = req.params;
    const queryParams = req.query;
    const userAgent = req.headers['user-agent'];

    return {
      id,
      queryParams,
      userAgent
    }
  }*/

  /*
  @Get()
  fetchReq(@Req() req: Request, @Res() res: Response) {
    const {id} = req.params;
    const queryParams = req.query;
    const userAgent = req.headers['user-agent'];

    return res.send(`<script>console.log("Id: ", "${id}")</script>`);

  } */

  /*
  @Get()
  fetchQuery(@Query('name') name: string) {
    return `Name : ${name}`;
  }

  */

  /*
  @Get()
  @HttpCode(201)
  fetchQuery(@Param('id') id: string,
            @Query('name') name: string,
            @Query('age') age: number, @Res() res: Response) {
  
    return res.send(200).json( {
      Id: `${id}`,
      Name: `${name}`,
      age: `${age}`
    })
  }
 */

  /*
  @Get()
  @HttpCode(HttpStatus.ACCEPTED)
  getAll() {
    return {msg: "This is a message", status: HttpStatus.BAD_GATEWAY};
  }
  */
 
  /*
  @Get(':id')
  getId(@Param('id', ParseIntPipe) id: number) {
    return `Fetched Id: ${id}`;
  }
    */

  /*
  @Get(':id')
  getId(@Param('id', ParseFloatPipe) id: number) {
    return `Fetched Id: ${id}`;
  }
  */

  /*
  @Get(':id')
  getId(@Query('isActive', ParseBoolPipe) isActive: boolean) {
    if(isActive) {
      return "Welcome Admin";
    }else {
      return "Welcome user";
    }
  }
    */
}
