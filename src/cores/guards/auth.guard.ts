import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jswtService: JwtService,
                private configService: ConfigService
    ) { }

    async canActivate(
        context: ExecutionContext
    ): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = request.headers?.authorization?.split(' ')[1];
        if(!token) throw new UnauthorizedException();

        try {
            const currentUser = await this.jswtService.verifyAsync(token, {
                secret: this.configService.get('JWT_SECRET_KEY')
            })

            request.currentUser = currentUser;

            return true;

        } catch {
                throw new UnauthorizedException();
        }
    }
}