import React, { useState } from 'react';
import { PRICING_PLANS } from '../constants';
import type { SubscriptionPlan } from '../types';
import Notification from './Notification';

interface PricingViewProps {
  themeClasses: { card: string; accent: string; button: string };
  onSubscribe: (plan: SubscriptionPlan) => void;
  currentPlan: SubscriptionPlan | null;
}

const CheckIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
  </svg>
);

const PaymentModal: React.FC<{
  plan: typeof PRICING_PLANS[0];
  onClose: () => void;
  onSubscribe: (plan: SubscriptionPlan) => void;
  themeClasses: { button: string };
}> = ({ plan, onClose, onSubscribe, themeClasses }) => {

  const handlePayment = () => {
    onSubscribe(plan.name as SubscriptionPlan);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-800 p-8 rounded-2xl max-w-sm w-full mx-4 text-center" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-2">Complete Your Purchase</h2>
        <p className="text-gray-400 mb-6">You are subscribing to <span className="font-bold text-white">{plan.name}</span> for <span className="font-bold text-white">₹{plan.price}/month</span>.</p>
        <div className="space-y-3">
           <button onClick={handlePayment} className={`w-full py-3 rounded-lg font-bold text-lg transition-transform transform hover:scale-105 ${themeClasses.button}`}>Pay with Google Pay (Simulated)</button>
           <button onClick={handlePayment} className={`w-full py-3 rounded-lg font-bold text-lg transition-transform transform hover:scale-105 ${themeClasses.button}`}>Pay with Paytm (Simulated)</button>
           <button onClick={handlePayment} className={`w-full py-3 rounded-lg font-bold text-lg transition-transform transform hover:scale-105 ${themeClasses.button}`}>Pay with PhonePe (Simulated)</button>
        </div>
        <button onClick={onClose} className="mt-6 text-gray-400 hover:text-white font-bold">Cancel</button>
      </div>
    </div>
  );
};


const PricingView: React.FC<PricingViewProps> = ({ themeClasses, onSubscribe, currentPlan }) => {
  const [selectedPlan, setSelectedPlan] = useState<(typeof PRICING_PLANS[0]) | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubscribeClick = (plan: typeof PRICING_PLANS[0]) => {
      if (plan.name === currentPlan) return;
      setSelectedPlan(plan);
  };

  const handleConfirmSubscription = (planName: SubscriptionPlan) => {
      onSubscribe(planName);
      setSelectedPlan(null);
      showNotification(`Successfully subscribed to ${planName}!`);
  };

  return (
    <>
      {notification && <Notification message={notification} />}
      {selectedPlan && <PaymentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} onSubscribe={handleConfirmSubscription} themeClasses={themeClasses} />}
      <div className="h-full overflow-y-auto p-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold mb-2">Subscription Plans</h1>
          <p className="text-lg text-gray-400">Choose the plan that's right for you.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            const isCurrent = currentPlan === plan.name;
            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 flex flex-col transition-transform transform hover:-translate-y-2 ${themeClasses.card} ${plan.popular ? `border-2 ${themeClasses.accent.replace('text-','border-')}` : 'border border-white/10'} ${isCurrent ? 'ring-4 ring-offset-2 ring-offset-transparent ' + themeClasses.accent.replace('text-','ring-') : ''}`}
              >
                {plan.popular && (
                  <span className={`absolute -top-4 right-6 px-4 py-1 text-sm font-bold rounded-full ${themeClasses.button}`}>
                    Most Popular
                  </span>
                )}
                <h2 className={`text-2xl font-bold ${themeClasses.accent}`}>{plan.name}</h2>
                <p className="text-4xl font-extrabold my-4">
                  ₹{plan.price}<span className="text-base font-medium text-gray-400">/month</span>
                </p>
                <ul className="space-y-3 mb-8 text-gray-300 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center font-semibold">
                      <CheckIcon />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSubscribeClick(plan)}
                  disabled={isCurrent}
                  className={`w-full py-3 rounded-lg font-bold text-lg transition-transform transform hover:scale-105 ${isCurrent ? 'bg-gray-600 cursor-not-allowed' : themeClasses.button}`}
                >
                  {isCurrent ? 'Current Plan' : 'Subscribe Now'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default PricingView;