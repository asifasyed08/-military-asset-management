router.get('/', (req, res) => {
    res.json({
        totalAssets: 100,
        transfers: 20,
        assignments: 50
    });
});