const books = require("../models/bookModel")
const stripe = require('stripe')(process.env.stripeKey);

// add book
exports.addBookController = async (req, res) => {
    console.log("Inside AddBookController");
    console.log(req.body);
    console.log(req.files);
    const { title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category } = req.body
    console.log(title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category);

    uploadImg = []

    req.files.map((item) => uploadImg.push(item.filename))
    console.log(uploadImg);

    const email = req.payload
    console.log(email);

    try {
        const existingBook = await books.findOne({ title, userMail: email })
        if (existingBook) {
            res.status(401).json("You already added this book")
        } else {
            const newBook = new books({
                title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category, uploadImg, userMail: email
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
    } catch (err) {
        res.status(500).json(err)
    }





}

// to get home books
exports.getHomeBooksController = async (req, res) => {

    try {
        const allHomebooks = await books.find().sort({ _id: -1 }).limit(4)
        res.status(200).json(allHomebooks)

    } catch (err) {
        res.status(500).json(err)
    }
}

// to get all books
exports.getAllBooksController = async (req, res) => {
    const searchKey = req.query.search
    console.log(searchKey);
    const email = req.payload


    try {
        const query = {
            title: {
                $regex: searchKey, $options: "i"
            },
            userMail: {
                $ne: email
            }
        }
        const allbooks = await books.find(query)
        res.status(200).json(allbooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// to get a books
exports.getABooksController = async (req, res) => {
    const { id } = req.params
    console.log(id);


    try {
        const book = await books.findOne({ _id: id })
        res.status(200).json(book)
    } catch (err) {
        res.status(500).json(err)
    }
}

// to get all books added by user
exports.getAllUserBooksController = async (req, res) => {
    console.log("Inside getAllUserBooksController");
    const email = req.payload
    console.log(email);


    try {
        const allUserBooks = await books.find({ userMail: email })
        console.log(allUserBooks);
        
        res.status(200).json(allUserBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// to get books bought  by user
exports.getAllUserBroughtBooksController = async (req, res) => {
    console.log("Inside getAllUserBroughtBooksController");
    const email = req.payload
    console.log(email);


    try {
        const allUserBroughtBooks = await books.find({ bought: email })
        res.status(200).json(allUserBroughtBooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// to delete a user book
exports.deleteABookController = async (req, res) => {
    console.log("Inside deleteABookController");
    const { id } = req.params
    console.log(id);


    try {
        await books.findByIdAndDelete({ _id: id })
        res.status(200).json("delete successful")
    } catch (err) {
        res.status(500).json(err)
    }
}

// to make payment
exports.makePaymentController = async (req, res) => {
    console.log("Inside makePaymentController");
    const { bookDetails } = req.body
    const email = req.payload
    try {
        const existingBook = await books.findByIdAndUpdate({ _id: bookDetails._id },
            {
                title: bookDetails.title,
                author: bookDetails.author,
                noofpages: bookDetails.noofpages,
                imageurl: bookDetails.imageurl,
                price: bookDetails.price,
                dprice: bookDetails.dprice,
                Abstract: bookDetails.Abstract,
                publisher: bookDetails.publisher,
                language: bookDetails.language,
                isbn: bookDetails.isbn,
                category: bookDetails.category,
                uploadImg: bookDetails.uploadImg,
                status: "sold",
                userMail: bookDetails.userMail,
                bought: email
            }, { new: true })

        // variable of line item
        const line_item = [{
            price_data: {
                currency: "usd",
                product_data: {
                    name: bookDetails.title,
                    description: `${bookDetails.author} | ${bookDetails.publisher}`,
                    images: [bookDetails.imageurl],
                    metadata: {
                        title: bookDetails.title,
                        author: bookDetails.author,
                        noofpages: `${bookDetails.noofpages}`,
                        imageurl: bookDetails.imageurl,
                        price: `${bookDetails.price}`,
                        dprice: `${bookDetails.dprice}`,
                        Abstract: bookDetails.Abstract,
                        publisher: bookDetails.publisher,
                        language: bookDetails.language,
                        isbn: bookDetails.isbn,
                        category: bookDetails.category,
                        // uploadImg: bookDetails.uploadImg,
                        status: "sold",
                        userMail: bookDetails.userMail,
                        bought: email
                    }
                },
                unit_amount:Math.round(bookDetails.dprice*100)
            },
            quantity:1
        }]
        //create stripe checkout session 
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: line_item,
            mode: 'payment',
            success_url: 'https://bookstore-kappa-sandy.vercel.app/payment-success',
            cancel_url: 'https://bookstore-kappa-sandy.vercel.app/payment-error'
        });
        console.log(session);
        res.status(200).json({url:session.url})
        

    } catch (err) {
        res.status(500).json(err)
    }
}


// .......................Admin.........................

// to get all admin books
exports.getAllBooksAdminController = async (req, res) => {

    try {

        const allbooks = await books.find()
        res.status(200).json(allbooks)
    } catch (err) {
        res.status(500).json(err)
    }
}

// to approve Books
exports.approveBookController = async (req, res) => {

    const { _id, title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category, uploadImg, status, userMail, bought } = req.body
    console.log(_id, title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category, uploadImg, status, userMail, bought);


    try {
        const existingBook = await books.findByIdAndUpdate({ _id }, { _id, title, author, noofpages, imageurl, price, dprice, Abstract, publisher, language, isbn, category, uploadImg, status: "approved", userMail, bought }, { new: true })
        res.status(200).json(existingBook)
    } catch (err) {
        res.status(500).json(err)
    }
}

