import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Get account details',
    description:
      'Retrieves details of your Brevo account.\n\n**Use this to:**\n- Get account information (email, name, company, address)\n- Check plan details (type, credits, expiration)\n- Get relay information (for transactional emails)\n- Check Marketing Automation status\n- Access organization and user identifiers\n\n**Key information returned:**\n- Complete account details (organization ID, user ID, company information)\n- Address and contact information\n- Plan configurations and credit allocations across different verticals\n- Marketing Automation settings and tracker key (when enabled)\n- SMTP relay configuration for transactional emails\n- Enterprise features availability status\n\n**Important considerations:**\n- Provides comprehensive account overview for billing and configuration management\n- Essential for understanding current plan limitations and feature availability\n- Marketing Automation key is only returned when Marketing Automation is enabled on the account\n- Plan verticals show detailed breakdown across Marketing, Chat, and CRM categories (only returned when plan verticals are available)\n- Relay configuration crucial for transactional email setup and deliverability\n- Enterprise status determines access to advanced features and sub-account management\n',
    successDescription: 'Account information retrieved successfully',
  })
  .output(
    type(
      type(
        type({
          organization_id: type('string').describe('Unique identifier for the organization'),
          user_id: type('number.integer').describe('Unique identifier for the user'),
          enterprise: type('boolean').describe('Indicates if the account has enterprise features'),
          companyName: type('string').describe('Name of the company'),
          email: type('string.email').describe('Login Email'),
          firstName: type('string').describe('First Name'),
          lastName: type('string').describe('Last Name'),
        }),
      ).and(
        type({
          'address?': type({
            city: type('string').describe('City information'),
            country: type('string').describe('Country information'),
            street: type('string').describe('Street information'),
            zipCode: type('string').describe('Zip Code information'),
          }).describe('Address informations'),
        }),
      ),
    ).and(
      type({
        'marketingAutomation?': type({
          enabled: type('boolean').describe(
            'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
          ),
          'key?': type('string').describe('Marketing Automation Tracker ID'),
        }),
        plan: type(
          type({
            credits: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Remaining credits of the user'),
            creditsType: type("'sendLimit'").describe(
              'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
            ),
            'endDate?': type('string').describe(
              'Date of the period from which the plan will end\n(Unix timestamp format)',
            ),
            'startDate?': type('string').describe(
              'Date of the period from which the plan will start\n(Unix timestamp format)',
            ),
            type: type("'payAsYouGo' | 'free' | 'subscription' | 'sms'").describe(
              'Displays the plan type of the user',
            ),
          }),
        )
          .array()
          .describe('Information about your plans and credits'),
        'planVerticals?': type(
          type({
            planCategory: type("'Marketing' | 'Chat' | 'CRM'").describe('Category of the plan'),
            planType: type('string').describe('Type of plan within the category'),
            name: type('string').describe('Name of the plan'),
            status: type("'active' | 'inactive'").describe('Current status of the plan'),
            'startDate?': type('string').describe('Plan start date (Unix timestamp)'),
            'endDate?': type('string').describe('Plan end date (Unix timestamp)'),
            'users?': type({
              purchasedSeats: type('string').describe('Number of purchased user seats'),
              usedSeats: type('string').describe('Number of used user seats'),
            }).describe('User seat information for the plan'),
            'credits?': type('string').describe(
              'Credits allocated for this plan category (optional, may not be present for all plan categories)',
            ),
          }),
        )
          .array()
          .describe('Detailed information about different plan categories'),
        relay: type({
          data: type({
            port: type('number.integer').describe('Port used for SMTP Relay'),
            relay: type('string').describe('URL of the SMTP Relay'),
            userName: type('string.email').describe(
              'Email to use as login on transactional platform',
            ),
          }).describe('Data regarding the transactional email account'),
          enabled: type('boolean').describe(
            'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
          ),
        }).describe('Information about your transactional email account'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
