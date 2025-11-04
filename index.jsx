import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Coins, Vote, Package, Heart } from 'lucide-react';

const BlockchainPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          <div className="text-7xl">🔗</div>
          <h1 className="text-6xl font-bold text-blue-600">Understanding Blockchain</h1>
          <p className="text-3xl text-gray-600">A Fun Journey into Digital Trust</p>
          <div className="mt-8">
            <p className="text-2xl font-semibold text-purple-600">Presented by IEEE-VIT</p>
          </div>
        </div>
      )
    },
    
    // Slide 2: Icebreaker
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-blue-600 mb-12">Let's Start with Your Experience...</h2>
          <div className="space-y-8">
            <div className="bg-yellow-100 p-8 rounded-2xl border-4 border-yellow-400">
              <p className="text-3xl font-semibold text-gray-800">🎴 Have you ever traded cards or items with friends?</p>
            </div>
            <div className="bg-green-100 p-8 rounded-2xl border-4 border-green-400">
              <p className="text-3xl font-semibold text-gray-800">💰 Have you borrowed money from a friend or lent money?</p>
            </div>
            <div className="bg-purple-100 p-8 rounded-2xl border-4 border-purple-400">
              <p className="text-3xl font-semibold text-gray-800">🤔 How do you keep track? How do you make sure no one cheats?</p>
            </div>
            <div className="bg-red-100 p-8 rounded-2xl border-4 border-red-400 mt-8">
              <p className="text-3xl font-semibold text-gray-800 text-center">💡 These everyday situations reveal a BIG problem: <span className="text-red-600">TRUST</span></p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 3: The Trust Problem
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-red-600 mb-8">The Challenge: Trust & Records</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-red-50 p-6 rounded-xl border-4 border-red-300">
              <p className="text-2xl font-bold text-red-600 mb-4">❌ Without Good Records</p>
              <ul className="text-xl space-y-3 text-gray-700">
                <li>• People can lie about what happened</li>
                <li>• No proof of transactions</li>
                <li>• Arguments and confusion</li>
                <li>• Need someone to keep track</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-xl border-4 border-green-300">
              <p className="text-2xl font-bold text-green-600 mb-4">✅ With Blockchain</p>
              <ul className="text-xl space-y-3 text-gray-700">
                <li>• Everyone has the same record</li>
                <li>• Can't change the past</li>
                <li>• Transparent and fair</li>
                <li>• No need for a middleman</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 4: What is Blockchain
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-blue-600 mb-8">Simply Put...</h2>
          <div className="bg-blue-50 p-8 rounded-2xl border-4 border-blue-300">
            <p className="text-3xl font-semibold text-gray-800 mb-6">
              A blockchain is like a <span className="text-blue-600">shared digital notebook</span> that everyone can read, but <span className="text-red-600">no one can erase</span> what's already written!
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 mt-12">
            <div className="bg-purple-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">📦</div>
              <p className="text-2xl font-bold text-purple-700">Blocks</p>
              <p className="text-lg text-gray-600 mt-2">Store information</p>
            </div>
            <div className="bg-green-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">🔗</div>
              <p className="text-2xl font-bold text-green-700">Chains</p>
              <p className="text-lg text-gray-600 mt-2">Connect together</p>
            </div>
            <div className="bg-orange-100 p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">🔒</div>
              <p className="text-2xl font-bold text-orange-700">Secure</p>
              <p className="text-lg text-gray-600 mt-2">Can't be changed</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 5: Block Structure
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-blue-600 mb-8">What's Inside a Block?</h2>
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-8 rounded-3xl shadow-2xl w-96">
              <div className="bg-white p-6 rounded-xl mb-4">
                <p className="text-xl font-bold text-gray-800 mb-2">📋 Data/Transaction</p>
                <p className="text-lg text-gray-600">"Alex gave Jordan 5 coins"</p>
              </div>
              <div className="bg-white p-6 rounded-xl mb-4">
                <p className="text-xl font-bold text-gray-800 mb-2">🔑 Unique Hash</p>
                <p className="text-lg text-gray-600 font-mono">A7F3B2...</p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <p className="text-xl font-bold text-gray-800 mb-2">🔗 Previous Hash</p>
                <p className="text-lg text-gray-600 font-mono">9K2L8P...</p>
              </div>
            </div>
          </div>
          <p className="text-2xl text-center text-gray-700 mt-8">
            Each block is linked to the one before it, creating an unbreakable chain!
          </p>
        </div>
      )
    },
    
    // Slide 6: Google Doc Analogy
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-blue-600 mb-8">Like a Shared Google Doc</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-red-50 p-6 rounded-xl border-4 border-red-300">
              <p className="text-2xl font-bold text-red-600 mb-4">❌ Regular Document</p>
              <ul className="text-xl space-y-2 text-gray-700">
                <li>• One person controls it</li>
                <li>• Can delete or change anything</li>
                <li>• Others must trust them</li>
              </ul>
            </div>
            <div className="bg-green-50 p-6 rounded-xl border-4 border-green-300">
              <p className="text-2xl font-bold text-green-600 mb-4">✅ Blockchain</p>
              <ul className="text-xl space-y-2 text-gray-700">
                <li>• Everyone has a copy</li>
                <li>• Can only add, not delete</li>
                <li>• Everyone can verify</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-100 p-6 rounded-xl mt-8">
            <p className="text-2xl text-center font-semibold text-blue-800">
              🔍 Everyone can see it • 🚫 No secret edits • ✨ Transparent and fair
            </p>
          </div>
        </div>
      )
    },
    
    // Slide 7: Why is it Secure?
    {
      content: (
        <div className="space-y-8 p-8">
          <h2 className="text-5xl font-bold text-red-600 mb-8">Why Can't Anyone Cheat?</h2>
          <div className="space-y-6">
            <div className="bg-purple-100 p-6 rounded-xl border-l-8 border-purple-500">
              <p className="text-2xl font-bold text-purple-800 mb-3">🔗 1. Linked Chain</p>
              <p className="text-xl text-gray-700">Each block connects to the previous one. Change one block, and the whole chain breaks!</p>
            </div>
            <div className="bg-green-100 p-6 rounded-xl border-l-8 border-green-500">
              <p className="text-2xl font-bold text-green-800 mb-3">👥 2. Many Copies</p>
              <p className="text-xl text-gray-700">Thousands of people have the same copy. Can't fool everyone at once!</p>
            </div>
            <div className="bg-orange-100 p-6 rounded-xl border-l-8 border-orange-500">
              <p className="text-2xl font-bold text-orange-800 mb-3">✅ 3. Group Verification</p>
              <p className="text-xl text-gray-700">Before adding a new block, most people must agree it's correct.</p>
            </div>
            <div className="bg-blue-100 p-6 rounded-xl border-l-8 border-blue-500">
              <p className="text-2xl font-bold text-blue-800 mb-3">🔒 4. Special Code (Hash)</p>
              <p className="text-xl text-gray-700">Each block has a unique fingerprint. Change anything = different fingerprint!</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 8: Activity Introduction
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <h1 className="text-6xl font-bold text-purple-600">🎭 Human Blockchain Activity</h1>
          <div className="bg-gradient-to-r from-purple-200 to-pink-200 p-8 rounded-3xl">
            <p className="text-3xl font-semibold text-gray-800 text-center">
              We need 10 volunteers to become our "blocks"!
            </p>
            <p className="text-2xl text-gray-700 text-center mt-4">
              The rest of you will be the "validators"
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 mt-8">
            <div className="bg-blue-100 p-6 rounded-xl text-center">
              <p className="text-4xl mb-4">📦</p>
              <p className="text-2xl font-bold text-blue-700">Blocks (10 students)</p>
              <p className="text-lg text-gray-600">Will remember transactions</p>
            </div>
            <div className="bg-green-100 p-6 rounded-xl text-center">
              <p className="text-4xl mb-4">👥</p>
              <p className="text-2xl font-bold text-green-700">Validators (everyone else)</p>
              <p className="text-lg text-gray-600">Will catch errors!</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 9: Activity Rules
    {
      content: (
        <div className="space-y-6 p-8">
          <h2 className="text-5xl font-bold text-purple-600 mb-8">Activity Rules - Listen Carefully! 📋</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 bg-blue-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-blue-600">1</div>
              <p className="text-2xl text-gray-800"><strong>Blocks:</strong> Form a line facing the audience</p>
            </div>
            <div className="flex items-start space-x-4 bg-green-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-green-600">2</div>
              <p className="text-2xl text-gray-800"><strong>First block:</strong> Say a simple transaction: "Alex gave Jordan 5 coins"</p>
            </div>
            <div className="flex items-start space-x-4 bg-purple-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-purple-600">3</div>
              <p className="text-2xl text-gray-800"><strong>Second block:</strong> Repeat ALL previous transactions + add your own</p>
            </div>
            <div className="flex items-start space-x-4 bg-orange-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-orange-600">4</div>
              <p className="text-2xl text-gray-800"><strong>Continue:</strong> Each block repeats everything before them + adds new transaction</p>
            </div>
            <div className="flex items-start space-x-4 bg-red-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-red-600">5</div>
              <p className="text-2xl text-gray-800"><strong>Validators:</strong> Shout "BLOCKCHAIN ERROR!" if someone makes a mistake!</p>
            </div>
          </div>
          <div className="bg-yellow-100 p-6 rounded-xl mt-6 border-4 border-yellow-400">
            <p className="text-2xl text-center font-bold text-yellow-800">⚡ Ready? Let's see how strong your blockchain memory is!</p>
          </div>
        </div>
      )
    },
    
    // Slide 10: Activity Part 2
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <h2 className="text-5xl font-bold text-red-600 mb-8">🎭 The Plot Twist!</h2>
          <div className="bg-red-100 p-8 rounded-2xl border-4 border-red-400 max-w-3xl">
            <p className="text-3xl font-semibold text-gray-800 text-center mb-6">
              Now, one early block will secretly change their transaction...
            </p>
            <p className="text-2xl text-gray-700 text-center">
              What do you think will happen to the rest of the chain?
            </p>
          </div>
          <div className="text-8xl">😱</div>
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className="bg-purple-100 p-6 rounded-xl text-center border-4 border-purple-400">
              <p className="text-2xl font-bold text-purple-800">Will the chain break?</p>
            </div>
            <div className="bg-orange-100 p-6 rounded-xl text-center border-4 border-orange-400">
              <p className="text-2xl font-bold text-orange-800">Will validators catch it?</p>
            </div>
          </div>
          <div className="bg-yellow-100 p-6 rounded-xl">
            <p className="text-2xl text-center font-semibold text-yellow-800">
              This demonstrates why blockchain is tamper-proof! 🔒
            </p>
          </div>
        </div>
      )
    },
    
    // Slide 11: Activity Learnings
    {
      content: (
        <div className="space-y-6 p-8">
          <h2 className="text-5xl font-bold text-green-600 mb-8">What Did We Learn?</h2>
          <div className="space-y-6">
            <div className="bg-blue-100 p-6 rounded-xl border-l-8 border-blue-500">
              <p className="text-2xl font-bold text-blue-800 mb-3">🔗 Connected Blocks</p>
              <p className="text-xl text-gray-700">Each block depends on the previous one (like remembering all transactions before yours)</p>
            </div>
            <div className="bg-red-100 p-6 rounded-xl border-l-8 border-red-500">
              <p className="text-2xl font-bold text-red-800 mb-3">🚫 Immutability</p>
              <p className="text-xl text-gray-700">Changing one block breaks the whole chain (that's why it got confusing!)</p>
            </div>
            <div className="bg-green-100 p-6 rounded-xl border-l-8 border-green-500">
              <p className="text-2xl font-bold text-green-800 mb-3">✅ Consensus</p>
              <p className="text-xl text-gray-700">Validators make sure everything is correct (you caught the errors!)</p>
            </div>
            <div className="bg-purple-100 p-6 rounded-xl border-l-8 border-purple-500">
              <p className="text-2xl font-bold text-purple-800 mb-3">👥 Decentralization</p>
              <p className="text-xl text-gray-700">No single person in charge - everyone works together</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 12: Transition to Real World
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <h1 className="text-6xl font-bold text-blue-600 text-center">Now Let's See Blockchain in Action! 🚀</h1>
          <div className="text-8xl">🌍</div>
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-8 rounded-3xl max-w-4xl">
            <p className="text-3xl font-semibold text-gray-800 text-center">
              Blockchain isn't just theory - it's already changing the world!
            </p>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-8">
            <div className="bg-yellow-100 p-4 rounded-xl text-center">
              <p className="text-4xl mb-2">💰</p>
              <p className="text-lg font-semibold text-yellow-700">Money</p>
            </div>
            <div className="bg-blue-100 p-4 rounded-xl text-center">
              <p className="text-4xl mb-2">🗳️</p>
              <p className="text-lg font-semibold text-blue-700">Voting</p>
            </div>
            <div className="bg-green-100 p-4 rounded-xl text-center">
              <p className="text-4xl mb-2">📦</p>
              <p className="text-lg font-semibold text-green-700">Products</p>
            </div>
            <div className="bg-red-100 p-4 rounded-xl text-center">
              <p className="text-4xl mb-2">🏥</p>
              <p className="text-lg font-semibold text-red-700">Healthcare</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 13: Real World - Cryptocurrency
    {
      content: (
        <div className="space-y-8 p-8">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Coins className="w-20 h-20 text-yellow-500" />
            <h2 className="text-5xl font-bold text-yellow-600">Cryptocurrency</h2>
          </div>
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-2xl">
            <p className="text-2xl font-semibold text-gray-800 mb-6">
              Digital money that works without banks! 💸
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">💰</span>
                <p className="text-xl text-gray-700"><strong>Bitcoin, Ethereum</strong> - digital currencies built on blockchain</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🌍</span>
                <p className="text-xl text-gray-700">Send money <strong>anywhere in the world instantly</strong></p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🏦</span>
                <p className="text-xl text-gray-700"><strong>No bank needed</strong> - direct person to person transactions</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🔒</span>
                <p className="text-xl text-gray-700">Every transaction is <strong>recorded and verified</strong> by the network</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 14: Real World - Voting
    {
      content: (
        <div className="space-y-8 p-8">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Vote className="w-20 h-20 text-blue-500" />
            <h2 className="text-5xl font-bold text-blue-600">Secure Voting</h2>
          </div>
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-8 rounded-2xl">
            <p className="text-2xl font-semibold text-gray-800 mb-6">
              Making elections fair and transparent!
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🗳️</span>
                <p className="text-xl text-gray-700">Each vote is recorded on the blockchain</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🚫</span>
                <p className="text-xl text-gray-700">Impossible to change or delete votes</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">✅</span>
                <p className="text-xl text-gray-700">Everyone can verify the results</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🔐</span>
                <p className="text-xl text-gray-700">Your vote stays anonymous but verifiable</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 15: Real World - Supply Chain
    {
      content: (
        <div className="space-y-8 p-8">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Package className="w-20 h-20 text-green-500" />
            <h2 className="text-5xl font-bold text-green-600">Supply Chain Tracking</h2>
          </div>
          <div className="bg-gradient-to-r from-green-100 to-teal-100 p-8 rounded-2xl">
            <p className="text-2xl font-semibold text-gray-800 mb-6">
              Track products from factory to your home!
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🏭</span>
                <p className="text-xl text-gray-700">See where your products come from</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">✅</span>
                <p className="text-xl text-gray-700">Verify if products are authentic (not fake)</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🌱</span>
                <p className="text-xl text-gray-700">Check if food is organic and fresh</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📦</span>
                <p className="text-xl text-gray-700">Track every step: made → shipped → delivered</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 16: Real World - Healthcare
    {
      content: (
        <div className="space-y-8 p-8">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Heart className="w-20 h-20 text-red-500" />
            <h2 className="text-5xl font-bold text-red-600">Healthcare Records</h2>
          </div>
          <div className="bg-gradient-to-r from-red-100 to-pink-100 p-8 rounded-2xl">
            <p className="text-2xl font-semibold text-gray-800 mb-6">
              Keeping medical records safe and accessible!
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🏥</span>
                <p className="text-xl text-gray-700">All your medical history in one secure place</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">👨‍⚕️</span>
                <p className="text-xl text-gray-700">Doctors can access your records with permission</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🔒</span>
                <p className="text-xl text-gray-700">Records can't be lost or changed without you knowing</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">⚡</span>
                <p className="text-xl text-gray-700">Quick access in emergencies</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 17: Where Else Can We Use It?
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <h2 className="text-5xl font-bold text-purple-600">Where Else Can Blockchain Be Used?</h2>
          <div className="text-8xl">🤔💭</div>
          <div className="grid grid-cols-2 gap-6 w-full max-w-4xl">
            <div className="bg-blue-100 p-6 rounded-xl text-center">
              <p className="text-3xl mb-2">🎓</p>
              <p className="text-xl font-semibold text-blue-700">Education & Certificates</p>
            </div>
            <div className="bg-green-100 p-6 rounded-xl text-center">
              <p className="text-3xl mb-2">🎮</p>
              <p className="text-xl font-semibold text-green-700">Gaming & NFTs</p>
            </div>
            <div className="bg-purple-100 p-6 rounded-xl text-center">
              <p className="text-3xl mb-2">🎵</p>
              <p className="text-xl font-semibold text-purple-700">Music & Art Rights</p>
            </div>
            <div className="bg-orange-100 p-6 rounded-xl text-center">
              <p className="text-3xl mb-2">🏛️</p>
              <p className="text-xl font-semibold text-orange-700">Government Records</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-xl mt-4">
            <p className="text-2xl text-gray-700 text-center font-semibold">
              Any situation where trust and transparency matter!
            </p>
          </div>
        </div>
      )
    },
    
    // Slide 18: Quiz Time
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <h1 className="text-6xl font-bold text-green-600">🎯 Quiz Time!</h1>
          <div className="bg-gradient-to-r from-yellow-200 to-orange-200 p-8 rounded-3xl">
            <p className="text-3xl font-semibold text-gray-800 text-center">
              Let's test what you've learned!
            </p>
          </div>
          <div className="text-8xl">🏆</div>
          <div className="bg-purple-100 p-6 rounded-xl">
            <p className="text-2xl text-center font-semibold text-purple-800">
              Top answers get goodies! 🎁
            </p>
          </div>
        </div>
      )
    },
    
    // Slide 19: Quiz Questions
    {
      content: (
        <div className="space-y-6 p-8">
          <h2 className="text-4xl font-bold text-green-600 mb-8">Quick Questions</h2>
          <div className="space-y-5">
            <div className="bg-blue-50 p-5 rounded-xl border-l-8 border-blue-500">
              <p className="text-2xl font-semibold text-blue-800">Q1: What makes blockchain secure?</p>
            </div>
            <div className="bg-purple-50 p-5 rounded-xl border-l-8 border-purple-500">
              <p className="text-2xl font-semibold text-purple-800">Q2: Can you change a block once it's added to the chain?</p>
            </div>
            <div className="bg-green-50 p-5 rounded-xl border-l-8 border-green-500">
              <p className="text-2xl font-semibold text-green-800">Q3: Who controls the blockchain?</p>
            </div>
            <div className="bg-orange-50 p-5 rounded-xl border-l-8 border-orange-500">
              <p className="text-2xl font-semibold text-orange-800">Q4: Name one real-world application of blockchain</p>
            </div>
            <div className="bg-red-50 p-5 rounded-xl border-l-8 border-red-500">
              <p className="text-2xl font-semibold text-red-800">Q5: In our activity, who were the validators?</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 20: Key Takeaways
    {
      content: (
        <div className="space-y-6 p-8">
          <h2 className="text-5xl font-bold text-blue-600 mb-8 text-center">Key Takeaways 🎓</h2>
          <div className="space-y-5">
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-6 rounded-xl">
              <p className="text-2xl font-bold text-blue-800 mb-2">✅ What is Blockchain?</p>
              <p className="text-xl text-gray-700">A shared, secure digital record that can't be changed</p>
            </div>
            <div className="bg-gradient-to-r from-purple-100 to-purple-200 p-6 rounded-xl">
              <p className="text-2xl font-bold text-purple-800 mb-2">🔒 Why is it Secure?</p>
              <p className="text-xl text-gray-700">Blocks are linked, distributed, and verified by everyone</p>
            </div>
            <div className="bg-gradient-to-r from-green-100 to-green-200 p-6 rounded-xl">
              <p className="text-2xl font-bold text-green-800 mb-2">👥 Decentralization</p>
              <p className="text-xl text-gray-700">No single point of control - everyone participates</p>
            </div>
            <div className="bg-gradient-to-r from-red-100 to-red-200 p-6 rounded-xl">
              <p className="text-2xl font-bold text-red-800 mb-2">🌍 Real-world Uses</p>
              <p className="text-xl text-gray-700">Cryptocurrency, voting, supply chain, healthcare, and more!</p>
            </div>
          </div>
        </div>
      )
    },
    
    // Slide 21: Thank You
    {
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <div className="text-8xl mb-4">🙏</div>
          <h1 className="text-6xl font-bold text-purple-600 text-center">Thank You!</h1>
          <div className="bg-gradient-to-r from-purple-200 to-pink-200 p-8 rounded-3xl">
            <p className="text-3xl font-semibold text-gray-800 text-center">
              Now you know how blockchain works!
            </p>
          </div>
          <div className="mt-8">
            <p className="text-3xl font-semibold text-blue-600">Questions?</p>
          </div>
          <div className="text-xl text-gray-600">
            Presented by IEEE-VIT
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  return (
    <div className="relative h-screen bg-gray-50">
      {/* Main Content */}
      <div className="h-full overflow-hidden">
        {slides[currentSlide].content}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center space-x-8">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-3 rounded-full transition-all ${currentSlide === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-100'}`}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        {/* Slide Counter */}
        <div className="text-xl font-semibold text-gray-700 bg-white px-6 py-2 rounded-full shadow-md">
          {currentSlide + 1} / {slides.length}
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-3 rounded-full transition-all ${currentSlide === slides.length - 1 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-100'}`}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-0 right-0">
        <div className="flex justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                currentSlide === index ? 'bg-blue-600 w-4' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlockchainPresentation;
