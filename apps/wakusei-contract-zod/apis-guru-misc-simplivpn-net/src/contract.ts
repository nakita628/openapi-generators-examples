import { oc } from '@orpc/contract'
import { DisableUserSchema, EnableUserSchema, RegisterSchema, UserLoginSchema } from './components'

export const contract = {
  postDisableUser: oc
    .route({
      method: 'POST',
      path: '/disable-user',
      tags: ['SimpliVPNAPI'],
      summary: 'DisableUser',
      description: "This route allows you to disable a user's vpn access.",
      successDescription: 'Success',
    })
    .input(DisableUserSchema),
  postEnableUser: oc
    .route({
      method: 'POST',
      path: '/enable-user',
      tags: ['SimpliVPNAPI'],
      summary: 'EnableUser',
      description:
        "This route allows you to enable a user's vpn access. This route can only be called using your user's Bearer Auth token.",
      successDescription: 'Success',
    })
    .input(EnableUserSchema),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['SimpliVPNAPI'],
      summary: 'Login',
      description:
        'This route allows you to login a user. The response will give you a Bearer auth token to use with all rquests pertaining to the user. This token expires in 7 days, so for every request you should check if you get an unauthorized responsve and re-validate the login if needed.',
      successDescription: 'Success',
    })
    .input(UserLoginSchema),
  postRegister: oc
    .route({
      method: 'POST',
      path: '/register',
      tags: ['SimpliVPNAPI'],
      summary: 'Register',
      description:
        "This route allows VPN Admin user's with an api key to register a vpn user account. This route can only be called using your api key supplied to you from SimpliVPN. Before calling this you should use your api key to call the /UsernameAvailable route to make sure the username you want is available first. All subsequent user requests following can be done using the user's api token, their token's expire every 7 days, so you should occasionally check them and if you get unauthorized, refresh their token by calling /login route. This route will also auto-enable a new user.",
      successDescription: 'Success',
    })
    .input(RegisterSchema),
  getServerSummaries: oc.route({
    method: 'GET',
    path: '/server-summaries',
    tags: ['SimpliVPNAPI'],
    successDescription: 'Success',
  }),
  getServers: oc.route({
    method: 'GET',
    path: '/servers',
    tags: ['SimpliVPNAPI'],
    successDescription: 'Success',
  }),
  postUsernameAvailable: oc
    .route({
      method: 'POST',
      path: '/username-available',
      tags: ['SimpliVPNAPI'],
      summary: 'UsernameAvailable',
      description:
        "This route allows VPN Admin user's to check if a specific username is available before registering an account username. This route can only be called using your api key supplied to you from SimpliVPN.",
      successDescription: 'Success',
    })
    .input(EnableUserSchema),
}
