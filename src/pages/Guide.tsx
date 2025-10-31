const Guide = () => {
    return (
        <>
            <h1>Guide to Using Telegram Delete Advanced</h1>
            <p>Telegram does not allow you to delete received messages within a specific time range.</p>
            <p>Deleting each message manually would take a lot of time, and for very long chats it is practically impossible.</p>
            <p>This is where Telegram Delete Advanced comes in! We hope you find it useful.</p>
            <ol>
                <li>
                    <b>Get your Telegram credentials:</b><br />
                    Go to <a href="https://my.telegram.org" target="_blank" rel="noopener noreferrer">my.telegram.org</a>, log in, and create a new app to obtain your <b>API ID</b> and <b>API Hash</b>.
                </li>
                <li>
                    <b>Fill out the form:</b><br />
                    Enter your <b>API ID</b>, <b>API Hash</b>, <b>Chat Username</b> (e.g. <code>@groupname</code>), <b>Start Date</b>, and <b>End Date</b>.
                </li>
                <li>
                    <b>Start the deletion:</b><br />
                    Click the <b>Delete</b> button. The system will check the messages in the selected chat and delete those within the specified dates.
                </li>
                <li>
                    <b>View the results:</b><br />
                    When finished, you will see how many messages were checked and how many were deleted.
                </li>
                <li>
                    <b>Important notes:</b><br />
                    - You can only delete your own messages.<br />
                    - Telegram credentials are required to authorize the operation.<br />
                    - Never share your credentials with others.
                </li>
            </ol>
        </>
    )
}
export default Guide