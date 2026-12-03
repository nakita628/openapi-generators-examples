import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MembershipListSchema,
  MembershipSchema,
  PreferencesSchema,
  TeamListSchema,
  TeamSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'List teams',
    description:
      'Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.',
    successDescription: 'Teams List',
  })
  .input(
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
    }),
  )
  .output(TeamListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['teams'],
    summary: 'Create team',
    description:
      'Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.',
    successStatus: 201,
    successDescription: 'Team',
  })
  .input(
    type({
      teamId: type('string').describe(
        "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Team name. Max length: 128 chars.'),
      'roles?': type('string[]').describe(
        'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      ),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}',
    tags: ['teams'],
    summary: 'Get team',
    description: 'Get a team by its ID. All team members have read access for this resource.',
    successDescription: 'Team',
  })
  .input(type({ teamId: type('string') }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamId = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}',
    tags: ['teams'],
    summary: 'Update name',
    description: "Update the team's name by its unique ID.",
    successDescription: 'Team',
  })
  .input(
    type({
      teamId: type('string'),
      name: type('string').describe('New team name. Max length: 128 chars.'),
    }),
  )
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/teams/{teamId}',
    tags: ['teams'],
    summary: 'Delete team',
    description:
      'Delete a team using its ID. Only team members with the owner role can delete the team.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ teamId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/memberships',
    tags: ['teams'],
    summary: 'List team memberships',
    description:
      "Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.",
    successDescription: 'Memberships List',
  })
  .input(
    type({
      teamId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
    }),
  )
  .output(MembershipListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMemberships = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/memberships',
    tags: ['teams'],
    summary: 'Create team membership',
    description:
      "Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.\n\nYou only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.\n\nUse the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team. \n\nPlease note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.\n",
    successStatus: 201,
    successDescription: 'Membership',
  })
  .input(
    type({
      teamId: type('string'),
      'email?': type('string').describe('Email of the new team member.'),
      'userId?': type('string').describe('ID of the user to be added to a team.'),
      'phone?': type('string').describe(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      roles: type('string[]').describe(
        'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      ),
      'url?': type('string').describe(
        'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
      'name?': type('string').describe('Name of the new team member. Max length: 128 chars.'),
    }),
  )
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMembershipsMembershipId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/memberships/{membershipId}',
    tags: ['teams'],
    summary: 'Get team membership',
    description:
      'Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.',
    successDescription: 'Membership',
  })
  .input(type({ teamId: type('string'), membershipId: type('string') }))
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdMembershipsMembershipId = os
  .route({
    method: 'DELETE',
    path: '/teams/{teamId}/memberships/{membershipId}',
    tags: ['teams'],
    summary: 'Delete team membership',
    description:
      'This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ teamId: type('string'), membershipId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdMembershipsMembershipId = os
  .route({
    method: 'PATCH',
    path: '/teams/{teamId}/memberships/{membershipId}',
    tags: ['teams'],
    summary: 'Update membership',
    description:
      'Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).\n',
    successDescription: 'Membership',
  })
  .input(
    type({
      teamId: type('string'),
      membershipId: type('string'),
      roles: type('string[]').describe(
        "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
      ),
    }),
  )
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTeamIdMembershipsMembershipIdStatus = os
  .route({
    method: 'PATCH',
    path: '/teams/{teamId}/memberships/{membershipId}/status',
    tags: ['teams'],
    summary: 'Update team membership status',
    description:
      'Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.\n\nIf the request is successful, a session for the user is automatically created.\n',
    successDescription: 'Membership',
  })
  .input(
    type({
      teamId: type('string'),
      membershipId: type('string'),
      userId: type('string').describe('User ID.'),
      secret: type('string').describe('Secret key.'),
    }),
  )
  .output(MembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPrefs = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/prefs',
    tags: ['teams'],
    summary: 'Get team preferences',
    description:
      "Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).",
    successDescription: 'Preferences',
  })
  .input(type({ teamId: type('string') }))
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdPrefs = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}/prefs',
    tags: ['teams'],
    summary: 'Update preferences',
    description:
      "Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.",
    successDescription: 'Preferences',
  })
  .input(type({ teamId: type('string'), prefs: type({}).describe('Prefs key-value JSON object.') }))
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
