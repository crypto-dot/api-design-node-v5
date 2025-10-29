import type {Request, Response, NextFunction} from "express";
import { type ZodType, ZodError} from "zod/v4";

export const validateBody = (schema: ZodType) => {
    return (req : Request, res: Response, next: NextFunction ) => {
        try{
            const validatedData = schema.parse(req.body);
            // important to ensure validated data overwrites body due to possible type coercion
            req.body = validatedData;
            next();
        }catch(e) {
            // not necessary to catch error here we could just make a generic error handler that catches zod errors and outputs them nicely 
            if(e instanceof ZodError) {
                return res.status(400).json({
                    error: "Validation failed",
                    details: e.issues.map(issue => {
                        return {
                            field: issue.path.join("."),
                            message: issue.message
                        }
                    })
                });
            }
            return next(e);
        }
    }
}

export const validateParams = (schema: ZodType) => {
    return (req : Request, res: Response, next: NextFunction ) => {
        try{
            schema.parse(req.params);
            next();
        }catch(e) {
            // not necessary to catch error here we could just make a generic error handler that catches zod errors and outputs them nicely 
            if(e instanceof ZodError) {
                return res.status(400).json({
                    error: "Invalid Params",
                    details: e.issues.map(issue => {
                        return {
                            field: issue.path.join("."),
                            message: issue.message
                        }
                    })
                });
            }
            return next(e);
        }
    }
}

export const validateQuery = (schema: ZodType) => {
    return (req : Request, res: Response, next: NextFunction ) => {
        try{
            schema.parse(req.query);
            next();
        }catch(e) {
            // not necessary to catch error here we could just make a generic error handler that catches zod errors and outputs them nicely 
            if(e instanceof ZodError) {
                return res.status(400).json({
                    error: "Invalid Query",
                    details: e.issues.map(issue => {
                        return {
                            field: issue.path.join("."),
                            message: issue.message
                        }
                    })
                });
            }
            return next(e);
        }
    }
}