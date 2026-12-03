import { os } from '@orpc/server'
import { WebAuthnJavaScriptSchema } from '../components'

export const getWellKnownChangePassword = os
  .route({
    method: 'GET',
    path: '/.well-known/change-password',
    tags: ['frontend'],
    summary: 'Change Password URL',
    description:
      'This endpoint implements the W3C "change password URL" well-known location by\nredirecting the browser to the configured settings UI. Password managers follow\nthis redirect to take users straight to the page where they can change their\npassword.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownOryWebauthnJs = os
  .route({
    method: 'GET',
    path: '/.well-known/ory/webauthn.js',
    tags: ['frontend'],
    summary: 'Get WebAuthn JavaScript',
    description:
      'This endpoint provides JavaScript which is needed in order to perform WebAuthn login and registration.\n\nIf you are building a JavaScript Browser App (e.g. in ReactJS or AngularJS) you will need to load this file:\n\n```html\n<script src="https://public-kratos.example.org/.well-known/ory/webauthn.js" type="script" async />\n```\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
    successDescription: 'webAuthnJavaScript',
  })
  .output(WebAuthnJavaScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
