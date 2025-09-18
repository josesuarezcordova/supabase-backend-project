export const exampleFunction = async (req, res) => {
    try {
        // Your logic here, e.g., interacting with the database
        const data = {}; // Replace with actual data retrieval logic

        res.status(200).json({
            message: 'Function executed successfully',
            data: data,
        });
    } catch (error) {
        res.status(500).json({
            message: 'An error occurred',
            error: error.message,
        });
    }
};