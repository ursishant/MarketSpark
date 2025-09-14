// --- Hamburger Menu Logic ---
const hamburgerButton = document.getElementById('hamburger-button');
const mobileMenu = document.getElementById('mobile-menu');
const openIcon = document.getElementById('hamburger-open-icon');
const closeIcon = document.getElementById('hamburger-close-icon');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (hamburgerButton && mobileMenu && openIcon && closeIcon) {
    hamburgerButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        openIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
        const isExpanded = hamburgerButton.getAttribute('aria-expanded') === 'true';
        hamburgerButton.setAttribute('aria-expanded', !isExpanded);
    });
}


mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            openIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            hamburgerButton.setAttribute('aria-expanded', 'false');
        }
    });
});
// --- End Hamburger Menu Logic ---

const generateBtn = document.getElementById('generateBtn');
const btnText = document.getElementById('btn-text');
const btnSpinner = document.getElementById('btn-spinner');
const loader = document.getElementById('loader');
const resultsContainer = document.getElementById('results');
const errorContainer = document.getElementById('error');
const toast = document.getElementById('toast');
const validationError = document.getElementById('validation-error');

const socialTab = document.getElementById('socialTab');
const emailTab = document.getElementById('emailTab');
const adsTab = document.getElementById('adsTab');
const socialContent = document.getElementById('socialContent');
const emailContent = document.getElementById('emailContent');
const adsContent = document.getElementById('adsContent');

const generateHashtagsBtn = document.getElementById('generateHashtagsBtn');
const hashtagTopicInput = document.getElementById('hashtagTopic');
const hashtagsResult = document.getElementById('hashtagsResult');
const hashtagBtnText = document.getElementById('hashtag-btn-text');
const hashtagSpinner = document.getElementById('hashtag-spinner');

const spotTrendsBtn = document.getElementById('spotTrendsBtn');
const trendTopicInput = document.getElementById('trendTopic');
const trendsResult = document.getElementById('trendsResult');
const trendBtnText = document.getElementById('trend-btn-text');
const trendSpinner = document.getElementById('trend-spinner');

const repurposeContentBtn = document.getElementById('repurposeContentBtn');
const repurposeContentInput = document.getElementById('repurposeContentInput');
const repurposeResult = document.getElementById('repurposeResult');
const repurposeBtnText = document.getElementById('repurpose-btn-text');
const repurposeSpinner = document.getElementById('repurpose-spinner');

// Ensure the API URL is correctly set to the relative path
const TEXT_API_URL = '/generate';

// Add a debug log to verify the API URL
console.log('API URL:', TEXT_API_URL);

const platformIcons = {
    "Instagram": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    "TikTok": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.46-2.9-1.6-1.92-2.3-4.25-2.08-6.66.21-2.36 1.3-4.57 2.89-6.35 1.57-1.75 3.7-2.77 5.79-2.96 1.25-.11 2.5-.07 3.75-.02z"></path></svg>`,
    "X (Twitter)": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`,
    "Facebook": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"></path></svg>`,
    "LinkedIn": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"></path></svg>`,
    "Pinterest": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12.14.28C5.22.28.31 5.52.31 12.39c0 5.25 3.2 9.7 7.74 11.24.58.11.8-.25.8-.56 0-.28-.01-1.23-.02-2.42-3.1.68-3.75-1.34-3.75-1.34-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.7c0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.19.92-.26 1.9-.38 2.88-.38.98 0 1.96.13 2.88.38 2.21-1.5 3.18-1.19 3.18-1.19.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.69 5.41-5.26 5.69.42.36.79.99.79 2.02 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.81.56 4.53-1.54 7.73-6 7.73-11.25C23.97 5.52 19.05.28 12.14.28z"></path></svg>`,
    "Snapchat": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 14.53c.12-.13.23-.27.35-.4.49-.56.96-1.14 1.35-1.8.39-.65.7-1.36.88-2.14.18-.78.22-1.6.1-2.42-.11-.82-.4-1.6-.82-2.3-.42-.7-.98-1.3-1.62-1.8-.65-.49-1.36-.88-2.12-1.15-.77-.27-1.57-.4-2.38-.38-1.6.03-3.15.5-4.5 1.4-1.35.9-2.4 2.2-2.9 3.7-.5 1.5-.4 3.1.3 4.6.7 1.5 1.9 2.7 3.4 3.4 1.5.7 3.1.9 4.6.5 1-.26 1.9-.8 2.7-1.5zM12 14.75c-1.52 0-2.75-1.23-2.75-2.75S10.48 9.25 12 9.25s2.75 1.23 2.75 2.75-1.23 2.75-2.75 2.75z"></path></svg>`,
    "Telegram": `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-1.02.2-1.31l15.97-6.16c.73-.28 1.28.2 1.02.94L18.06 19.3c-.26.74-1.01.93-1.59.53l-4.16-2.98-1.95 1.89c-.23.23-.42.42-.83.42z"></path></svg>`,
}

async function generateMarketingContent() {
    const businessName = document.getElementById('businessName').value;
    const businessType = document.getElementById('businessType').value;
    const promotionGoal = document.getElementById('promotionGoal').value;
    const targetAudience = document.getElementById('targetAudience').value;
    const toneOfVoice = document.getElementById('toneOfVoice').value;
    const selectedPlatforms = Array.from(document.querySelectorAll('input[name="platform"]:checked')).map(cb => cb.value);

    if (!businessName || !businessType || !promotionGoal) {
        validationError.textContent = "Please fill out your brand's name, what you do, and your big idea.";
        validationError.classList.remove('hidden');
        return;
    }
    if (selectedPlatforms.length === 0) {
         validationError.textContent = "Please select at least one social media platform.";
        validationError.classList.remove('hidden');
        return;
    }
    validationError.classList.add('hidden');

    setLoadingState(true, 'generateBtn');

    const systemPrompt = `
        You are MarketSpark AI, a sharp, witty, and creative marketing co-pilot for modern brands.
        Generate a complete marketing package. The output MUST be a valid JSON object with no markdown.
        The JSON must have "socialMedia", "email", and "adCopy" keys.

        - "socialMedia": An array of objects for these platforms: ${selectedPlatforms.join(', ')}. Each object needs "platform", "content", and "hashtags".
        - "email": An object with "subject" and "body".
        - "adCopy": An object with "headline" and "description".
    `;
    
    const userQuery = `
        Business Name: "${businessName}"
        Business Type: "${businessType}"
        Promotion/Goal: "${promotionGoal}"
        Target Audience: "${targetAudience}"
        Tone of Voice: "${toneOfVoice}"
        Platforms: ${selectedPlatforms.join(', ')}
    `;

    try {
        const data = await callGenerativeApi(systemPrompt, userQuery);
        resultsContainer.classList.remove('hidden');
        displayResults(data);

    } catch (error) {
        console.error('Error generating content:', error);
        errorContainer.classList.remove('hidden');
    } finally {
        setLoadingState(false, 'generateBtn');
    }
}

async function generateHashtags() {
    const topic = hashtagTopicInput.value;
    if (!topic) {
        hashtagsResult.innerHTML = `<p class="text-red-400">Please enter a topic.</p>`;
        return;
    }
    setLoadingState(true, 'hashtagBtn');
    try {
        // Clear any previous errors
        hashtagsResult.innerHTML = '';
        
        const systemPrompt = `You are Hashtag Genius, an expert social media strategist. Generate a list of relevant hashtags for the topic. The output MUST be a valid JSON object with no markdown, having three keys: "niche", "broad", and "community", each with an array of hashtag strings.`;
        const userQuery = `Topic: "${topic}"`;
        
        const data = await callGenerativeApi(systemPrompt, userQuery);
        if (!data || !data.niche || !data.broad || !data.community) {
            throw new Error('Invalid response format from AI model');
        }
        displayHashtags(data);
    } catch(error) {
        console.error('Error generating hashtags:', error);
        hashtagsResult.innerHTML = `<p class="text-red-400">Failed to generate hashtags. Please try again.</p>`;
    } finally {
        setLoadingState(false, 'hashtagBtn');
    }
}

async function spotTrends() {
    const topic = trendTopicInput.value;
    if (!topic) {
        trendsResult.innerHTML = `<p class="text-red-400">Please enter a topic.</p>`;
        return;
    }
    setLoadingState(true, 'trendBtn');
    const systemPrompt = `You are Trend Spotter AI, a viral content analyst. For the given topic, identify 3-5 emerging trends or angles. The output MUST be a valid JSON object with no markdown. The JSON must have a "trends" key, which is an array of objects. Each object needs "angle" (a string), "idea" (a string), and "searches" (an array of 3-5 related search term strings).`;
    const userQuery = `Topic: "${topic}"`;
    try {
        const data = await callGenerativeApi(systemPrompt, userQuery);
        displayTrends(data);
    } catch(error) {
        console.error('Error spotting trends:', error);
        trendsResult.innerHTML = `<p class="text-red-400">Failed to spot trends. Please try again.</p>`;
    } finally {
        setLoadingState(false, 'trendBtn');
    }
}

async function repurposeContent() {
    const content = repurposeContentInput.value;
    if (!content) {
        repurposeResult.innerHTML = `<p class="text-red-400">Please paste some content.</p>`;
        return;
    }
    setLoadingState(true, 'repurposeBtn');
    const systemPrompt = `You are a Content Repurposing AI. Transform the user's text into various social media formats. The output MUST be a valid JSON object with no markdown. The JSON must have a "repurposed" key, an array of objects. Each object needs "platform" (e.g., "Twitter Thread", "LinkedIn Post", "Instagram Carousel Idea") and "content" (the repurposed text or idea as a string).`;
    const userQuery = `Content to repurpose: "${content}"`;
    try {
        const data = await callGenerativeApi(systemPrompt, userQuery);
        displayRepurposedContent(data);
    } catch(error) {
        console.error('Error repurposing content:', error);
        repurposeResult.innerHTML = `<p class="text-red-400">Failed to repurpose content. Please try again.</p>`;
    } finally {
        setLoadingState(false, 'repurposeBtn');
    }
}

async function callGenerativeApi(systemPrompt, userQuery) {
    try {
        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] },
            generationConfig: { responseMimeType: "application/json" }
        };

        console.log('Making API request to:', TEXT_API_URL);
        console.log('Request payload:', payload);

        const response = await fetchWithRetry(TEXT_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        console.log('API Response:', result);

        // The actual content is nested, so we need to check for it
        const candidate = result.candidates?.[0];
        if (!candidate) {
            console.error('No candidates in response:', result);
            throw new Error('No response from AI model');
        }

        if (!candidate.content?.parts?.[0]?.text) {
            console.error('Invalid response structure:', candidate);
            throw new Error('Invalid response structure from AI model');
        }

        try {
            const parsedContent = JSON.parse(candidate.content.parts[0].text);
            console.log('Successfully parsed response:', parsedContent);
            return parsedContent;
        } catch (parseError) {
            console.error('Failed to parse JSON:', candidate.content.parts[0].text);
            throw new Error('Invalid JSON in AI model response');
        }
    } catch (error) {
        console.error('Error in callGenerativeApi:', error);
        throw error;
    }
}

async function fetchWithRetry(url, options, maxAttempts = 3) {
    let lastError = null;
    let lastResponse = null;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        try {
            console.log(`Attempt ${attempt + 1}/${maxAttempts} - Fetching ${url}`);
            
            // Ensure we have proper headers
            options.headers = {
                ...options.headers,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };

            const response = await fetch(url, options);
            lastResponse = response;

            // Log response headers for debugging
            console.log(`Response status: ${response.status}`);
            console.log(`Response headers:`, Object.fromEntries([...response.headers]));

            if (response.ok) {
                return response;
            }

            // Store error details
            const errorBody = await response.text();
            lastError = {
                status: response.status,
                statusText: response.statusText,
                body: errorBody
            };

            console.error(`--- API Request Failed (Attempt ${attempt + 1}) ---`);
            console.error(`URL: ${url}`);
            console.error(`Method: ${options.method}`);
            console.error(`Status: ${response.status} (${response.statusText})`);
            console.error(`Response Body:`, errorBody);
            console.error(`------------------------------------------`);

            // Don't retry on client errors except specific cases
            if (response.status !== 429 && response.status < 500 && response.status !== 405) {
                throw new Error(`Client error: ${response.status} ${response.statusText}`);
            }

            // For 405 Method Not Allowed, throw specific error
            if (response.status === 405) {
                throw new Error(`Method ${options.method} not allowed for ${url}. Allowed methods: ${response.headers.get('Allow')}`);
            }

            // Calculate delay with exponential backoff and jitter
            const delay = Math.min(1000 * (2 ** attempt) + Math.random() * 1000, 10000);
            console.log(`Retrying after ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));

        } catch (error) {
            console.error(`Fetch attempt ${attempt + 1} failed:`, error);
            lastError = error;

            if (attempt === maxAttempts - 1) {
                // On final attempt, throw detailed error
                throw new Error(
                    `API request failed after ${maxAttempts} attempts. ` +
                    `Last error: ${lastError.message}. ` +
                    `Last status: ${lastResponse?.status || 'N/A'}. ` +
                    `URL: ${url}`
                );
            }

            // Add jitter to prevent thundering herd
            const delay = Math.min(1000 * (2 ** attempt) + Math.random() * 1000, 10000);
            console.log(`Retrying after ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    throw new Error(`Fetch failed after ${maxAttempts} attempts. Last error: ${lastError?.message}`);
}

function setLoadingState(isLoading, type) {
     if (type === 'generateBtn') {
        btnSpinner.classList.toggle('hidden', !isLoading);
        generateBtn.disabled = isLoading;
        if(isLoading) {
            btnText.textContent = "Generating...";
            resultsContainer.classList.add('hidden');
            errorContainer.classList.add('hidden');
            loader.style.display = 'flex';
        } else {
            loader.style.display = 'none';
            btnText.textContent = "Generate Content";
        }
     } else if (type === 'hashtagBtn') {
        hashtagSpinner.classList.toggle('hidden', !isLoading);
        generateHashtagsBtn.disabled = isLoading;
        hashtagBtnText.textContent = isLoading ? "Finding..." : "Generate";
     } else if (type === 'trendBtn') {
        trendSpinner.classList.toggle('hidden', !isLoading);
        spotTrendsBtn.disabled = isLoading;
        trendBtnText.textContent = isLoading ? "Analyzing..." : "Spot Trends";
     } else if (type === 'repurposeBtn') {
        repurposeSpinner.classList.toggle('hidden', !isLoading);
        repurposeContentBtn.disabled = isLoading;
        repurposeBtnText.textContent = isLoading ? "Transforming..." : "Repurpose";
     }
}

function displayResults(data) {
    socialContent.innerHTML = '';
    emailContent.innerHTML = '';
    adsContent.innerHTML = '';
    data.socialMedia.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'card-bg rounded-lg p-6 mb-4 border border-slate-800';
        const icon = platformIcons[post.platform] || '';
        postElement.innerHTML = `
            <div class="flex justify-between items-center mb-4">
                <div class="flex items-center gap-3">${icon}<h4 class="text-xl font-semibold text-white">${post.platform} Post</h4></div>
                <button class="copy-btn bg-slate-700 hover:bg-slate-600 text-sm text-white font-bold py-1 px-3 rounded-md transition" data-text="${post.content + '\n\n' + post.hashtags.join(' ')}">Copy</button>
            </div>
            <p class="text-slate-300 whitespace-pre-wrap">${post.content}</p>
            <p class="mt-4 text-purple-400 font-medium">${post.hashtags.join(' ')}</p>`;
        socialContent.appendChild(postElement);
    });
    emailContent.innerHTML = `<div class="card-bg rounded-lg p-6 border border-slate-800"><div class="flex justify-between items-center mb-4"><h4 class="text-xl font-semibold text-white">Email Newsletter</h4><button class="copy-btn bg-slate-700 hover:bg-slate-600 text-sm text-white font-bold py-1 px-3 rounded-md transition" data-text="${'Subject: ' + data.email.subject + '\n\n' + data.email.body}">Copy</button></div><p class="text-slate-400 mb-2"><strong>Subject:</strong> ${data.email.subject}</p><div class="border-t border-slate-700 my-2"></div><p class="text-slate-300 whitespace-pre-wrap">${data.email.body}</p></div>`;
    adsContent.innerHTML = `<div class="card-bg rounded-lg p-6 border border-slate-800"><div class="flex justify-between items-center mb-4"><h4 class="text-xl font-semibold text-white">Digital Ad Copy</h4><button class="copy-btn bg-slate-700 hover:bg-slate-600 text-sm text-white font-bold py-1 px-3 rounded-md transition" data-text="${'Headline: ' + data.adCopy.headline + '\n\n' + 'Description: ' + data.adCopy.description}">Copy</button></div><p class="text-slate-400 mb-2"><strong>Headline:</strong> ${data.adCopy.headline}</p><div class="border-t border-slate-700 my-2"></div><p class="text-slate-300">${data.adCopy.description}</p></div>`;
    switchTab('social');
    document.querySelectorAll('.copy-btn').forEach(button => button.addEventListener('click', () => copyToClipboard(button.getAttribute('data-text'))));
}

function displayHashtags(data) {
    hashtagsResult.innerHTML = `<div class="space-y-3"><div><h5 class="font-bold text-slate-300">Niche</h5><p class="text-slate-400 break-words">${data.niche.join(' ')}</p></div><div><h5 class="font-bold text-slate-300">Broad</h5><p class="text-slate-400 break-words">${data.broad.join(' ')}</p></div><div><h5 class="font-bold text-slate-300">Community</h5><p class="text-slate-400 break-words">${data.community.join(' ')}</p></div></div>`;
}

function displayTrends(data) {
    let html = '<div class="space-y-4">';
    data.trends.forEach(trend => {
        html += `<div><h5 class="font-bold text-slate-300">${trend.angle}</h5><p class="text-slate-400 italic mb-1">"${trend.idea}"</p><p class="text-sky-400 text-xs">${trend.searches.join(', ')}</p></div>`;
    });
    trendsResult.innerHTML = html + '</div>';
}

function displayRepurposedContent(data) {
     let html = '<div class="space-y-4">';
    data.repurposed.forEach(item => {
        html += `<div><h5 class="font-bold text-slate-300">${item.platform}</h5><p class="text-slate-400 whitespace-pre-wrap">${item.content}</p></div>`;
    });
    repurposeResult.innerHTML = html + '</div>';
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => showToast()).catch(err => console.error('Failed to copy text: ', err));
}

function showToast() {
    toast.classList.remove('opacity-0', 'translate-y-2');
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
    }, 2000);
}

function switchTab(tabName) {
    [socialTab, emailTab, adsTab].forEach(t => t.classList.remove('active'));
    [socialContent, emailContent, adsContent].forEach(c => c.classList.remove('active'));
    if (tabName === 'social') { socialTab.classList.add('active'); socialContent.classList.add('active'); } 
    else if (tabName === 'email') { emailTab.classList.add('active'); emailContent.classList.add('active'); }
    else if (tabName === 'ads') { adsTab.classList.add('active'); adsContent.classList.add('active'); }
}

generateBtn.addEventListener('click', generateMarketingContent);
generateHashtagsBtn.addEventListener('click', generateHashtags);
spotTrendsBtn.addEventListener('click', spotTrends);
repurposeContentBtn.addEventListener('click', repurposeContent);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});

