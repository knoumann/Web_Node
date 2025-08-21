import { Request, Response } from "express";
import { getHelloMessage } from "../providers/hello.provider";

export const helloController = {
  getHello: (req: Request, res: Response) => {
    res.json({ message: getHelloMessage() });
  },
};
