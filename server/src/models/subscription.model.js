/**
 * @typedef {'BASIC' | 'PREMIUM'} Plan
 * @typedef {'ACTIVE' | 'SUSPENDED'} SubscriptionStatus
 */

/**
 * @typedef Subscription
 * @property {number} id
 * @property {number} userId
 * @property {Plan} plan
 * @property {SubscriptionStatus} status
 */
