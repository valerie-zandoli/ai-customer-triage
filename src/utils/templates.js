/**
 * Recommendation Templates - Maps categories to recommended actions
 */

const actionTemplates = {
  "Billing Issue": "Route to the billing team to review the customer's account and charges.",
  "Technical Problem": "Route to technical support. Collect the error details, device or browser, and steps to reproduce.",
  "General Inquiry": "Answer the question or share the relevant help article.",
  "Feature Request": "Thank the customer and log the request for the product team.",
  "Unknown": "Review manually."
}

/**
 * Get recommended action for a given category
 * 
 * @param {string} category - The message category
 * @param {string} urgency - The urgency level
 * @returns {string} - Recommended next step
 */
export function getRecommendedAction(category, urgency) {
  const action = actionTemplates[category] || "No recommendation available."
  // Escalate urgent messages whatever the category, in case the category is wrong
  return urgency === 'High'
    ? `Escalate now for immediate follow-up by a support agent. ${action}`
    : action
}

/**
 * Get all available categories
 * 
 * @returns {string[]} - List of categories
 */
export function getAvailableCategories() {
  return Object.keys(actionTemplates)
}

/**
 * Determines if message should be escalated
 * 
 * @param {string} category - The message category
 * @param {string} urgency - The urgency level
 * @param {string} message - The original message
 * @returns {boolean} - Whether to escalate
 */
export function shouldEscalate(category, urgency, message) {
  return message.length > 100
}
