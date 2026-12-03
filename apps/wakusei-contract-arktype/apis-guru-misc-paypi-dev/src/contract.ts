import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postCheckCode: oc
    .route({
      method: 'POST',
      path: '/checkCode',
      summary: 'Check verification code',
      description:
        "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
      successDescription:
        'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
    })
    .input(type({ 'code?': 'string', 'email?': 'string' }))
    .output(type({ 'message?': 'string', 'success?': 'boolean' })),
  postSendCode: oc
    .route({
      method: 'POST',
      path: '/sendCode',
      summary: 'Send verification code',
      description:
        "This request send's a code to the given email address, which should be returned to check it is correct.",
      successDescription: 'Success - Email sent',
    })
    .input(type({ 'email?': 'string' }))
    .output(type({ 'message?': 'boolean', 'success?': 'boolean' })),
}
